"use client";

import { Send, ShieldCheck, Star, Zap } from "lucide-react";
import type { ChargingStationItem } from "@/constants";

function getGoogleMapsStationUrl(station: ChargingStationItem): string {
  const url = new URL("https://www.google.com/maps/search/");
  url.searchParams.set("api", "1");
  const isCoordAddress = /^-?\d+\.\d+,\s*-?\d+\.\d+$/.test(station.address);
  url.searchParams.set(
    "query",
    isCoordAddress
      ? `${station.name} (${station.lat},${station.lng})`
      : `${station.name}, ${station.address}`
  );
  if (station.placeId) {
    url.searchParams.set("query_place_id", station.placeId);
  }
  return url.toString();
}

interface FindNearbyStationsListProps {
  stations: ChargingStationItem[];
  selectedStation: ChargingStationItem | null;
  onSelectStation: (station: ChargingStationItem) => void;
  onResetFilter: () => void;
  hasGoogleMapsKey: boolean;
}

export function FindNearbyStationsList({
  stations,
  selectedStation,
  onSelectStation,
  onResetFilter,
  hasGoogleMapsKey,
}: FindNearbyStationsListProps) {
  return (
    <div className="flex flex-col lg:col-span-5">
      <div className="flex items-center justify-between px-1 pb-2.5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#101F2B]">
          Stations ({stations.length})
        </h2>
        <span className="text-xs text-[#263D47]/70">Click any hub to focus map</span>
      </div>

      <div className="max-h-[560px] space-y-3.5 overflow-y-auto px-0.5 py-1">
        {stations.length === 0 ? (
          <div className="rounded-3xl border border-[#101F2B]/12 bg-white p-6 text-center text-sm text-[#263D47] shadow-sm">
            No stations match the selected connector filter. Try selecting{" "}
            <button
              type="button"
              onClick={onResetFilter}
              className="cursor-pointer font-semibold text-[#77B028] underline"
            >
              All
            </button>
            .
          </div>
        ) : (
          stations.map((station) => {
            const isSelected = selectedStation?.id === station.id;
            const available = station.availablePorts ?? 3;
            const total = station.totalPorts ?? 4;
            const price = station.priceRange ?? "₹18-50";
            const powerLabel = station.powerRange ?? `30-${station.powerKw} KW`;
            const primaryConnector = station.connectors[0] ?? "CCS2";
            const reliability = station.reliabilityLabel ?? "Highly Reliable";

            return (
              <div
                key={station.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectStation(station)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectStation(station);
                  }
                }}
                className={`cursor-pointer rounded-3xl border bg-white p-4 transition-all ${
                  isSelected
                    ? "border-[#77B028] shadow-[0_10px_28px_rgba(16,31,43,0.1)] ring-1 ring-[#77B028]"
                    : "border-[#101F2B]/10 shadow-[0_4px_18px_rgba(16,31,43,0.05)] hover:border-[#77B028]/60 hover:shadow-[0_8px_24px_rgba(16,31,43,0.08)]"
                }`}
              >
                {/* Top Row: Circle Bolt Icon + Station Title + Operator/Distance/Rating */}
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#101F2B]/35 bg-white text-[#101F2B]">
                    <Zap className="h-5 w-5" strokeWidth={1.8} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[15px] font-bold tracking-tight text-[#101F2B]">
                      {station.name}
                    </h3>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#263D47]/80">
                      <span>{station.operator}</span>
                      {station.distanceKm != null ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{station.distanceKm} km</span>
                        </>
                      ) : null}
                      <Star className="ml-0.5 h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]" />
                      <span className="font-semibold text-[#101F2B]">
                        {station.rating ?? 4.6}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Middle Row: 3-Column Spec Box */}
                <div className="mt-3.5 grid grid-cols-3 divide-x divide-[#DCE7E3] rounded-2xl border border-[#DCE7E3] bg-[#F7F9F5]/45 px-2 py-2.5 text-center">
                  <div className="px-1">
                    <p className="text-sm font-bold text-[#4C7A14]">
                      {available}/{total}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#263D47]/70">
                      Available
                    </p>
                  </div>
                  <div className="px-1">
                    <p className="text-sm font-bold text-[#101F2B]">{price}</p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#263D47]/70">
                      per kWh
                    </p>
                  </div>
                  <div className="px-1">
                    <p className="text-sm font-bold text-[#101F2B]">{powerLabel}</p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#263D47]/70">
                      {primaryConnector} · DC
                    </p>
                  </div>
                </div>

                {/* Bottom Row: Reliability Badge + Map Focus + Book Now */}
                <div className="mt-3.5 flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4C7A14]">
                    <ShieldCheck className="h-4 w-4 fill-[#4C7A14] text-white" />
                    <span>{reliability}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={getGoogleMapsStationUrl(station)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${station.name} details in Google Maps`}
                      title="Open station details in Google Maps"
                      onClick={(e) => e.stopPropagation()}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#77B028] text-white shadow-sm transition-colors hover:bg-[#659920]"
                    >
                      <Send className="h-4 w-4" strokeWidth={2} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {!hasGoogleMapsKey ? (
        <p className="mt-3 rounded-xl border border-[#101F2B]/10 bg-[#DCE7E3]/45 px-3.5 py-2.5 text-[11px] leading-relaxed text-[#263D47]/85">
          Tip: Add <code className="font-mono font-semibold">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> in{" "}
          <code className="font-mono font-semibold">frontend/.env.local</code> to switch from the embedded map to custom interactive Google Maps JavaScript &amp; Places API markers.
        </p>
      ) : null}
    </div>
  );
}
