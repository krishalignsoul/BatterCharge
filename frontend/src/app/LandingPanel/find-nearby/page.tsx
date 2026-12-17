"use client";

import { useCallback, useEffect, useState } from "react";
import { CITY_PRESETS, CURATED_STATIONS, FIND_NEARBY_DATA } from "@/constants/LandingPanel";
import type { ChargingStationItem } from "@/types/station.types";
import { useMapPadding } from "@/hooks/LandingPanel/useMapPadding";
import { lookupStations } from "@/lib/api/chargingStations";
import { MapSearchSection } from "@/components/LandingPanel/FindNearby/MapSearchSection";
import { FindNearbyMapCanvas } from "@/components/LandingPanel/FindNearby/FindNearbyMapCanvas";
import { FindNearbyStationsList } from "@/components/LandingPanel/FindNearby/FindNearbyStationsList";

const GOOGLE_MAPS_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim() || "";

export default function FindNearbyPage() {
  const { mapArea, searchPanel, cardPanel, padding } = useMapPadding();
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

    async function loadStations() {
      try {
        const data = await lookupStations(search?.location ?? CITY_PRESETS[0].name, signal);
        if (signal.aborted) return;
        if (!data) {
          setError(FIND_NEARBY_DATA.locationError);
          return;
        }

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
        if (search && !signal.aborted) setError(FIND_NEARBY_DATA.lookupError);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }

    void loadStations();
    return () => controller.abort();
  }, [search, selectStation]);

  return (
    <section ref={mapArea} id="nearby-map" className="absolute inset-0 flex flex-col overflow-hidden bg-background">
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
          <MapSearchSection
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
