"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CITY_PRESETS,
  CURATED_STATIONS,
  FIND_NEARBY_DATA,
  type ChargingStationItem,
} from "@/constants";
import { LocationSearchBar } from "@/components/common";
import { FindNearbyMapCanvas } from "./FindNearbyMapCanvas";
import { FindNearbyStationsList } from "./FindNearbyStationsList";

const GOOGLE_MAPS_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

export function NearbyChargersMap() {
  const mapArea = useRef<HTMLElement>(null);
  const searchPanel = useRef<HTMLDivElement>(null);
  const cardPanel = useRef<HTMLDivElement>(null);
  const [padding, setPadding] = useState({ left: 0, top: 0, bottom: 0 });

  useEffect(() => {
    const area = mapArea.current!;
    const search = searchPanel.current!;
    const cards = cardPanel.current!;
    const observer = new ResizeObserver(() => {
      const frame = area.getBoundingClientRect();
      const panel = search.getBoundingClientRect();
      const availableHeight = cards.getBoundingClientRect().top - frame.top;
      // Reserve the search column on wide screens and the search row on phones.
      const column = frame.width - (panel.right - frame.left) >= 360;
      setPadding({
        left: column ? Math.round(panel.right - frame.left) : 0,
        top: column ? 0 : Math.round(Math.min(panel.bottom - frame.top, availableHeight * 0.7)),
        bottom: Math.round(frame.height - availableHeight),
      });
    });
    for (const element of [area, search, cards]) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const [center, setCenter] = useState<{ lat: number; lng: number }>({
    lat: CITY_PRESETS[0].lat,
    lng: CITY_PRESETS[0].lng,
  });
  const [stations, setStations] = useState<ChargingStationItem[]>(() =>
    CURATED_STATIONS.filter((station) => station.address.includes(CITY_PRESETS[0].name))
  );
  const [selectedStation, setSelectedStation] = useState<ChargingStationItem | null>(stations[0] ?? null);

  const [exploring, setExploring] = useState(false);
  const selectStation = useCallback((station: ChargingStationItem | null) => {
    setExploring(false);
    setSelectedStation(station);
  }, []);
  const releaseFocus = useCallback(() => {
    setExploring(true);
    setSelectedStation(null);
  }, []);

  const [search, setSearch] = useState<{ location: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const params = new URLSearchParams({ q: search?.location ?? CITY_PRESETS[0].name });

    async function loadStations() {
      try {
        const response = await fetch(`/api/chargers?${params}`, { signal });
        if (signal.aborted) return;
        if (response.status === 404) {
          setError("Location not found. Try a city, area or pincode.");
          return;
        }
        if (!response.ok) throw new Error("Station lookup failed");
        const data: {
          center: { lat: number; lng: number };
          stations: ChargingStationItem[];
        } = await response.json();
        if (signal.aborted) return;

        const nearby = data.stations.filter((station) => (station.distanceKm ?? 0) <= 15);
        setCenter(data.center);
        setStations(nearby);
        if (search) {
          selectStation(nearby[0] ?? null);
        } else {
          // Respect manual map movement while the initial stations load.
          setSelectedStation((current) =>
            current ? nearby.find((station) => station.id === current.id) ?? nearby[0] ?? null : null
          );
        }
      } catch {
        if (search && !signal.aborted) setError("Couldn’t load stations. Please try again.");
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }

    void loadStations();
    return () => controller.abort();
  }, [search, selectStation]);

  return (
    <section ref={mapArea} id="nearby-map" className="absolute inset-0 flex flex-col overflow-hidden bg-line/40">
      <div className="absolute inset-0">
        <FindNearbyMapCanvas
          padding={padding}
          exploring={exploring}
          onReleaseFocus={releaseFocus}
          googleMapsKey={GOOGLE_MAPS_KEY}
          center={center}
          stations={stations}
          selectedStation={selectedStation}
          onSelectStation={selectStation}
        />
      </div>
      <div className="pointer-events-none flex min-h-0 flex-1 flex-col">
        <div ref={searchPanel} className="pointer-events-none relative z-20 mx-3 mt-3 max-w-[450px] shrink-0 sm:ml-5 sm:mt-5 lg:my-auto lg:ml-9">
          <div
            aria-hidden="true"
            className="absolute -inset-x-[25%] -inset-y-12 -z-10 rounded-[50%] lg:-inset-y-24 lg:-left-[55%] lg:-right-[24%]"
            style={{
              background: "radial-gradient(ellipse closest-side, var(--color-background) 42%, color-mix(in srgb, var(--color-background) 90%, transparent) 60%, transparent 100%)",
            }}
          />
          <h1 className="mb-3 text-[clamp(1.25rem,5.8vw,2rem)] font-bold leading-[1.08] tracking-[-0.04em] lg:mb-4 lg:text-5xl lg:[@media(max-height:680px)]:text-3xl">
            {FIND_NEARBY_DATA.titleLead}{" "}
            <span className="lg:block">{FIND_NEARBY_DATA.titleAccent}</span>
          </h1>
          <p className="mb-6 hidden max-w-[370px] text-base font-medium leading-relaxed lg:[@media(min-height:681px)]:block">
            {FIND_NEARBY_DATA.subtitle}
          </p>
          <div className="pointer-events-auto">
            <LocationSearchBar
              buttonLabel="Find chargers"
              loading={loading}
              error={error}
              onSearch={(location) => {
                setError(null);
                setLoading(true);
                setSearch({ location });
              }}
            />
          </div>
        </div>
      </div>
      <div ref={cardPanel} className="pointer-events-none relative z-10 mb-[max(2rem,env(safe-area-inset-bottom))] shrink-0">
        <FindNearbyStationsList
          stations={stations}
          selectedStation={selectedStation}
          onSelectStation={selectStation}
        />
      </div>
    </section>
  );
}
