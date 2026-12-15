"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CITY_PRESETS,
  CURATED_STATIONS,
  type ChargerConnector,
  type ChargingStationItem,
  type CityPreset,
} from "@/constants";
import { FindNearbyMapCanvas } from "./FindNearbyMapCanvas";
import { FindNearbySearchSection } from "./FindNearbySearchSection";
import { FindNearbyStationsList } from "./FindNearbyStationsList";

const GOOGLE_MAPS_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

export function NearbyChargersMap() {
  const [query, setQuery] = useState("Surat");
  const [activeCity, setActiveCity] = useState("Surat");
  const [connectorFilter, setConnectorFilter] = useState<"All" | ChargerConnector>("All");
  const [center, setCenter] = useState<{ lat: number; lng: number }>({
    lat: CITY_PRESETS[0].lat,
    lng: CITY_PRESETS[0].lng,
  });
  const [stations, setStations] = useState<ChargingStationItem[]>(() =>
    CURATED_STATIONS.slice(0, 6)
  );
  const [selectedStation, setSelectedStation] = useState<ChargingStationItem | null>(
    CURATED_STATIONS[0]
  );
  const [source, setSource] = useState<"google-places" | "openstreetmap" | "curated">(
    "curated"
  );
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const filteredStations = useMemo(() => {
    if (connectorFilter === "All") return stations;
    return stations.filter((s) => s.connectors.includes(connectorFilter));
  }, [stations, connectorFilter]);

  const fetchStations = useCallback(
    async (opts: { q?: string; lat?: number; lng?: number }) => {
      setLoading(true);
      setLocationError(null);
      try {
        const params = new URLSearchParams();
        if (opts.q) params.set("q", opts.q);
        if (opts.lat != null && opts.lng != null) {
          params.set("lat", String(opts.lat));
          params.set("lng", String(opts.lng));
        }
        const res = await fetch(`/api/chargers?${params.toString()}`);
        if (!res.ok) throw new Error("Failed to load charging stations");
        const data = (await res.json()) as {
          source: "google-places" | "openstreetmap" | "curated";
          center: { lat: number; lng: number };
          stations: ChargingStationItem[];
        };
        setSource(data.source);
        setCenter(data.center);
        setStations(data.stations);
        setSelectedStation(data.stations[0] ?? null);
      } catch {
        setLocationError("Unable to refresh live stations right now; showing cached hubs.");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Initial load for default city
  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams({
      q: CITY_PRESETS[0].name,
      lat: String(CITY_PRESETS[0].lat),
      lng: String(CITY_PRESETS[0].lng),
    });
    fetch(`/api/chargers?${params.toString()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            source: "google-places" | "openstreetmap" | "curated";
            center: { lat: number; lng: number };
            stations: ChargingStationItem[];
          } | null
        ) => {
          if (cancelled || !data) return;
          setSource(data.source);
          setCenter(data.center);
          setStations(data.stations);
          setSelectedStation(data.stations[0] ?? null);
        }
      )
      .catch(() => {
        // Keep initial curated fallback silently
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setActiveCity("");
    void fetchStations({ q: query.trim() });
  };

  const handleCitySelect = (city: CityPreset) => {
    setActiveCity(city.name);
    setQuery(city.name);
    void fetchStations({ q: city.name, lat: city.lat, lng: city.lng });
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by this browser.");
      return;
    }
    setLocating(true);
    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        setActiveCity("Near Me");
        setQuery("Near Me");
        void fetchStations({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        setLocating(false);
        setLocationError("Location permission denied. Search by city or pincode instead.");
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleSelectStation = useCallback((station: ChargingStationItem) => {
    setSelectedStation(station);
    setCenter({ lat: station.lat, lng: station.lng });
  }, []);

  return (
    <section className="relative bg-transparent py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <FindNearbySearchSection
          query={query}
          onQueryChange={setQuery}
          onSearchSubmit={handleSearchSubmit}
          onCitySelect={handleCitySelect}
          onUseMyLocation={handleUseMyLocation}
          activeCity={activeCity}
          connectorFilter={connectorFilter}
          onConnectorChange={setConnectorFilter}
          loading={loading}
          locating={locating}
          locationError={locationError}
          hasGoogleMapsKey={Boolean(GOOGLE_MAPS_KEY)}
          source={source}
        />

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <FindNearbyMapCanvas
            googleMapsKey={GOOGLE_MAPS_KEY}
            center={center}
            activeCity={activeCity}
            stations={filteredStations}
            selectedStation={selectedStation}
            onSelectStation={handleSelectStation}
          />

          <FindNearbyStationsList
            stations={filteredStations}
            selectedStation={selectedStation}
            onSelectStation={handleSelectStation}
            onResetFilter={() => setConnectorFilter("All")}
            hasGoogleMapsKey={Boolean(GOOGLE_MAPS_KEY)}
          />
        </div>
      </div>
    </section>
  );
}
