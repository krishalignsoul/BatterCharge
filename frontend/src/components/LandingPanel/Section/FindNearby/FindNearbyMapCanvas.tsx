"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ChargingStationItem } from "@/constants";

interface GoogleMapInstance {
  setCenter: (pos: { lat: number; lng: number }) => void;
  setZoom: (zoom: number) => void;
}

interface GoogleMarkerInstance {
  setMap: (map: GoogleMapInstance | null) => void;
  addListener: (event: string, cb: () => void) => void;
}

interface GoogleInfoWindowInstance {
  setContent: (html: string) => void;
  open: (map: GoogleMapInstance, marker: GoogleMarkerInstance) => void;
}

interface GoogleMapsNamespace {
  maps: {
    Map: new (
      el: HTMLElement,
      opts: {
        center: { lat: number; lng: number };
        zoom: number;
        mapTypeControl?: boolean;
        streetViewControl?: boolean;
        fullscreenControl?: boolean;
      }
    ) => GoogleMapInstance;
    Marker: new (opts: {
      position: { lat: number; lng: number };
      map: GoogleMapInstance;
      title: string;
      icon?: {
        path: number;
        scale: number;
        fillColor: string;
        fillOpacity: number;
        strokeColor: string;
        strokeWeight: number;
      };
    }) => GoogleMarkerInstance;
    InfoWindow: new () => GoogleInfoWindowInstance;
    SymbolPath: { CIRCLE: number };
  };
}

declare global {
  interface Window {
    google?: GoogleMapsNamespace;
  }
}

interface FindNearbyMapCanvasProps {
  googleMapsKey: string;
  center: { lat: number; lng: number };
  activeCity: string;
  stations: ChargingStationItem[];
  selectedStation: ChargingStationItem | null;
  onSelectStation: (station: ChargingStationItem) => void;
}

export function FindNearbyMapCanvas({
  googleMapsKey,
  center,
  activeCity,
  stations,
  selectedStation,
  onSelectStation,
}: FindNearbyMapCanvasProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<GoogleMapInstance | null>(null);
  const markersRef = useRef<GoogleMarkerInstance[]>([]);
  const infoWindowRef = useRef<GoogleInfoWindowInstance | null>(null);

  const [mapsSdkReady, setMapsSdkReady] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(googleMapsKey && window.google?.maps)
  );

  // Dynamically load Google Maps JS API when key is configured
  useEffect(() => {
    if (!googleMapsKey || mapsSdkReady) return;
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-google-maps-sdk="true"]'
    );
    if (existing) {
      const onLoaded = () => setMapsSdkReady(true);
      existing.addEventListener("load", onLoaded, { once: true });
      return () => existing.removeEventListener("load", onLoaded);
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      googleMapsKey
    )}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.dataset.googleMapsSdk = "true";
    script.onload = () => setMapsSdkReady(true);
    document.head.appendChild(script);
  }, [googleMapsKey, mapsSdkReady]);

  // Initialize & sync Google Maps JS markers when SDK is ready
  useEffect(() => {
    if (!googleMapsKey || !mapsSdkReady || !mapContainerRef.current || !window.google?.maps) {
      return;
    }
    const gm = window.google.maps;
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = new gm.Map(mapContainerRef.current, {
        center,
        zoom: 13,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
      });
      infoWindowRef.current = new gm.InfoWindow();
    } else {
      mapInstanceRef.current.setCenter(center);
    }

    for (const m of markersRef.current) {
      m.setMap(null);
    }
    markersRef.current = [];

    for (const station of stations) {
      const isSelected = selectedStation?.id === station.id;
      const marker = new gm.Marker({
        position: { lat: station.lat, lng: station.lng },
        map: mapInstanceRef.current,
        title: station.name,
        icon: {
          path: gm.SymbolPath.CIRCLE,
          scale: isSelected ? 10 : 8,
          fillColor: isSelected ? "#101F2B" : "#77B028",
          fillOpacity: 1,
          strokeColor: "#F7F9F5",
          strokeWeight: 2.5,
        },
      });
      marker.addListener("click", () => {
        onSelectStation(station);
        mapInstanceRef.current?.setCenter({ lat: station.lat, lng: station.lng });
        mapInstanceRef.current?.setZoom(14);
        if (infoWindowRef.current && mapInstanceRef.current) {
          infoWindowRef.current.setContent(
            `<div style="font-family:sans-serif;padding:4px 2px;color:#101F2B;max-width:220px;">
              <strong style="font-size:13px;">${station.name}</strong>
              <p style="font-size:11px;margin:4px 0;color:#263D47;">${station.address}</p>
              <span style="font-size:11px;font-weight:700;color:#77B028;">${station.powerKw} kW • ${station.connectors.join(", ")}</span>
            </div>`
          );
          infoWindowRef.current.open(mapInstanceRef.current, marker);
        }
      });
      markersRef.current.push(marker);
    }
  }, [googleMapsKey, mapsSdkReady, center, stations, selectedStation, onSelectStation]);

  // Embedded Google Maps URL displayed directly inside our website when no JS API key is set
  const embeddedMapUrl = useMemo(() => {
    if (selectedStation) {
      return `https://maps.google.com/maps?q=${encodeURIComponent(
        `${selectedStation.lat},${selectedStation.lng} (${selectedStation.name})`
      )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
    }
    const qParam =
      activeCity && activeCity !== "Near Me"
        ? `EV charging stations in ${activeCity}`
        : `EV charging stations near ${center.lat.toFixed(4)},${center.lng.toFixed(4)}`;
    return `https://maps.google.com/maps?q=${encodeURIComponent(
      qParam
    )}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
  }, [selectedStation, activeCity, center]);

  return (
    <div className="lg:col-span-7">
      <div className="relative h-[460px] w-full overflow-hidden rounded-2xl border border-[#101F2B]/15 bg-[#DCE7E3]/40 shadow-sm sm:h-[600px]">
        {googleMapsKey ? (
          <div ref={mapContainerRef} className="h-full w-full" />
        ) : (
          <iframe
            title="Nearby EV Charging Stations Map"
            src={embeddedMapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
            allowFullScreen
          />
        )}
      </div>
    </div>
  );
}
