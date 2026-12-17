"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { ChargingStationItem } from "@/types/common/station.types";

interface GoogleMapInstance {
  addListener: (event: string, cb: () => void) => { remove: () => void };
  panBy: (x: number, y: number) => void;
  setCenter: (pos: { lat: number; lng: number }) => void;
  setZoom: (zoom: number) => void;
}

interface GoogleMarkerInstance {
  setMap: (map: GoogleMapInstance | null) => void;
  addListener: (event: string, cb: () => void) => void;
}

interface GoogleInfoWindowInstance {
  addListener: (event: string, cb: () => void) => { remove: () => void };
  close: () => void;
  setContent: (content: HTMLElement) => void;
  open: (map: GoogleMapInstance, marker: GoogleMarkerInstance) => void;
}

interface GoogleMapsNamespace {
  maps: {
    Map: new (
      el: HTMLElement,
      opts: {
        center: { lat: number; lng: number };
        zoom: number;
        gestureHandling: "greedy";
        zoomControl?: boolean;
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

const StationMap = dynamic(() => import("./StationMap"), { ssr: false });

export interface FindNearbyMapCanvasProps {
  padding: { left: number; top: number; bottom: number };
  exploring: boolean;
  onReleaseFocus: () => void;
  googleMapsKey: string;
  center: { lat: number; lng: number };
  stations: ChargingStationItem[];
  selectedStation: ChargingStationItem | null;
  onSelectStation: (station: ChargingStationItem) => void;
}

export function FindNearbyMapCanvas({
  padding,
  exploring,
  onReleaseFocus,
  googleMapsKey,
  center,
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
        gestureHandling: "greedy",
        zoomControl: false,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
      });
      infoWindowRef.current = new gm.InfoWindow();
    }
    const map = mapInstanceRef.current;
    infoWindowRef.current?.close();
    if (!exploring) {
      map.setZoom(selectedStation ? 15 : 13);
      map.setCenter(selectedStation
        ? { lat: selectedStation.lat, lng: selectedStation.lng }
        : center
      );
      map.panBy(-padding.left / 2, (padding.bottom - padding.top) / 2);
    }

    for (const m of markersRef.current) {
      m.setMap(null);
    }
    markersRef.current = [];

    const palette = getComputedStyle(mapContainerRef.current);
    for (const station of stations) {
      const isSelected = selectedStation?.id === station.id;
      const marker = new gm.Marker({
        position: { lat: station.lat, lng: station.lng },
        map: mapInstanceRef.current,
        title: station.name,
        icon: {
          path: gm.SymbolPath.CIRCLE,
          scale: isSelected ? 10 : 8,
          fillColor: palette.getPropertyValue(isSelected ? "--color-brand" : "--color-foreground").trim(),
          fillOpacity: 1,
          strokeColor: palette.getPropertyValue("--color-surface").trim(),
          strokeWeight: 2.5,
        },
      });
      marker.addListener("click", () => onSelectStation(station));
      if (isSelected && infoWindowRef.current) {
        const content = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = station.name;
        const address = document.createElement("p");
        address.textContent = station.address;
        content.append(title, address, `${station.powerKw} kW • ${station.connectors.join(", ")}`);
        infoWindowRef.current.setContent(content);
        infoWindowRef.current.open(map, marker);
      }
      markersRef.current.push(marker);
    }

    if (exploring) return;
    const listeners = [
      map.addListener("dragstart", onReleaseFocus),
      map.addListener("zoom_changed", onReleaseFocus),
      infoWindowRef.current?.addListener("closeclick", onReleaseFocus),
    ];
    return () => listeners.forEach((listener) => listener?.remove());
  }, [googleMapsKey, mapsSdkReady, padding, center, stations, selectedStation, onSelectStation, exploring, onReleaseFocus]);

  return googleMapsKey ? (
    <div ref={mapContainerRef} className="h-full w-full" />
  ) : (
    <StationMap
      padding={padding}
      exploring={exploring}
      onReleaseFocus={onReleaseFocus}
      center={center}
      stations={stations}
      selectedStation={selectedStation}
      onSelectStation={onSelectStation}
    />
  );
}
