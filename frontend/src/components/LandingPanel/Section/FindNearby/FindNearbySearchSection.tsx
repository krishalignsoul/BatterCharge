"use client";

import Link from "next/link";
import { Compass, Loader2, Search, Zap } from "lucide-react";
import { ArrowLeft } from "lucide-react";
import {
  CITY_PRESETS,
  FIND_NEARBY_DATA,
  LANDING_ROUTES,
  type ChargerConnector,
  type CityPreset,
} from "@/constants";

interface FindNearbySearchSectionProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  onCitySelect: (city: CityPreset) => void;
  onUseMyLocation: () => void;
  activeCity: string;
  connectorFilter: "All" | ChargerConnector;
  onConnectorChange: (connector: "All" | ChargerConnector) => void;
  loading: boolean;
  locating: boolean;
  locationError: string | null;
  hasGoogleMapsKey: boolean;
  source: "google-places" | "openstreetmap" | "curated";
}

export function FindNearbySearchSection({
  query,
  onQueryChange,
  onSearchSubmit,
  onCitySelect,
  onUseMyLocation,
  activeCity,
  connectorFilter,
  onConnectorChange,
  loading,
  locating,
  locationError,
  hasGoogleMapsKey,
  source,
}: FindNearbySearchSectionProps) {
  return (
    <>

      {/* Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          
          <h1 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#101F2B] sm:text-5xl">
            {FIND_NEARBY_DATA.titleLead}{" "}
            <span className="font-serif italic font-normal text-[#77B028]">
              {FIND_NEARBY_DATA.titleAccent}
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#263D47]/80 sm:text-base">
            {FIND_NEARBY_DATA.subtitle}
          </p>
        </div>
      </div>

      {/* Search + Filter Controls */}
      <div className="mt-8 rounded-2xl border border-[#101F2B]/12 bg-white/80 p-4 shadow-sm backdrop-blur-sm sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <form onSubmit={onSearchSubmit} className="relative flex flex-1 items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#263D47]/60" />
              <input
                type="text"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder={FIND_NEARBY_DATA.searchPlaceholder}
                aria-label="Search EV charging locations"
                className="h-11 w-full rounded-full border border-[#101F2B]/15 bg-[#F7F9F5] pl-10 pr-4 text-sm text-[#101F2B] placeholder:text-[#263D47]/55 focus:border-[#77B028] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#101F2B] px-5 text-xs font-semibold text-[#F7F9F5] transition-colors hover:bg-[#263D47] disabled:opacity-60 sm:text-sm"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Search"}
            </button>
          </form>

          <button
            type="button"
            onClick={onUseMyLocation}
            disabled={locating}
            className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#77B028]/45 bg-[#77B028]/15 px-5 text-xs font-semibold text-[#101F2B] transition-colors hover:bg-[#77B028]/25 disabled:opacity-60 sm:text-sm"
          >
            {locating ? (
              <Loader2 className="h-4 w-4 animate-spin text-[#77B028]" />
            ) : (
              <Compass className="h-4 w-4 text-[#77B028]" />
            )}
            {FIND_NEARBY_DATA.nearMeLabel}
          </button>
        </div>

        {locationError ? (
          <p className="mt-2.5 text-xs font-medium text-amber-700">{locationError}</p>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#101F2B]/10 pt-3.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-[#263D47]/65">
              Cities:
            </span>
            {CITY_PRESETS.map((city) => {
              const active = activeCity === city.name;
              return (
                <button
                  key={city.name}
                  type="button"
                  onClick={() => onCitySelect(city)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#101F2B] text-[#F7F9F5]"
                      : "bg-[#DCE7E3]/60 text-[#263D47] hover:bg-[#DCE7E3]"
                  }`}
                >
                  {city.name}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-[#263D47]/65">
              Connector:
            </span>
            {FIND_NEARBY_DATA.connectors.map((conn) => {
              const active = connectorFilter === conn;
              return (
                <button
                  key={conn}
                  type="button"
                  onClick={() => onConnectorChange(conn)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#77B028] font-semibold text-[#101F2B]"
                      : "border border-[#101F2B]/12 bg-[#F7F9F5] text-[#263D47] hover:border-[#77B028]"
                  }`}
                >
                  {conn}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
