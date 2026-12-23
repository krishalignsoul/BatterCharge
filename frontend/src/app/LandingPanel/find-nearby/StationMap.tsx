"use client";

import { mapTheme } from "@/config/landingpanel/theme.config";
import { stationMapContent } from "@/content/LandingPanel/FindNearby/stationMap";
import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { FindNearbyMapCanvasProps } from "./FindNearbyMapCanvas";

export default function StationMap({
  padding,
  exploring,
  onReleaseFocus,
  center,
  stations,
  selectedStation,
  onSelectStation,
}: Omit<FindNearbyMapCanvasProps, "googleMapsKey">) {
  const container = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const map = L.map(container.current!, { scrollWheelZoom: true, zoomControl: false });
    mapRef.current = map;
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current!;
    const palette = getComputedStyle(map.getContainer());
    const markers = L.layerGroup().addTo(map);
    const bounds = L.latLngBounds([]);
    for (const station of stations) {
      const selected = station.id === selectedStation?.id;
      const point = L.latLng(station.lat, station.lng);
      bounds.extend(point);
      const label = document.createElement("span");
      label.textContent = station.name;
      L.circleMarker(point, {
        radius: selected ? 14 : 10,
        color: palette.getPropertyValue(mapTheme.markerBorder).trim(),
        weight: 3,
        fillOpacity: 1,
        fillColor: palette.getPropertyValue(selected ? mapTheme.selectedMarkerFill : mapTheme.markerFill).trim(),
      })
        .bindTooltip(label, { permanent: selected, direction: "top", offset: [0, -14] })
        .on("click", () => onSelectStation(station))
        .addTo(markers);
    }

    // Refresh markers without undoing a manual pan or zoom.
    if (exploring) return () => { markers.remove(); };

    // Fit the visible rectangle between the search controls and station cards.
    const margin = Math.max(0, Math.min(36, (map.getSize().y - padding.top - padding.bottom) / 4));
    const target = selectedStation
      ? L.latLngBounds([L.latLng(selectedStation.lat, selectedStation.lng)])
      : bounds;
    if (target.isValid()) {
      map.fitBounds(target, {
        animate: Boolean(selectedStation && map.getZoom() === 15),
        paddingTopLeft: [padding.left + margin, padding.top + margin],
        paddingBottomRight: [margin, padding.bottom + margin],
        maxZoom: selectedStation ? 15 : 13,
      });
    } else {
      map.setView(center, 12);
    }
    // Subscribe after positioning so automatic focus never pauses the carousel.
    map.on("movestart", onReleaseFocus);
    return () => {
      map.off("movestart", onReleaseFocus);
      markers.remove();
    };
  }, [padding, center, stations, selectedStation, onSelectStation, exploring, onReleaseFocus]);

  return <div ref={container} aria-label={stationMapContent.mapLabel} className="relative z-0 h-full w-full" />;
}
