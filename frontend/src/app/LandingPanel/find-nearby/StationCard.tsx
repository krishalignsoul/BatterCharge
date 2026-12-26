"use client";

import { stationCardContent } from "@/content/LandingPanel/FindNearby/stationCard";
import { Navigation, ShieldCheck, Star, Zap } from "lucide-react";
import type { ChargingStationItem } from "@/lib/station.types";
import { directionsUrl } from "@/lib/directionsUrl";

export interface StationCardProps {
  station: ChargingStationItem;
  selected: boolean;
  onSelectStation: (station: ChargingStationItem | null) => void;
}

export default function StationCard({ station, selected, onSelectStation }: StationCardProps) {
  return (
    <article className="bc-card bc-station-content">
      <button
        type="button"
        aria-pressed={selected}
        aria-label={stationCardContent.focus(station.name)}
        onClick={() => onSelectStation(selected ? null : station)}
        className="absolute inset-0 cursor-pointer rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground aria-pressed:ring-2 aria-pressed:ring-brand aria-pressed:ring-inset"
      />
      <div className="bc-station-header">
        <span className="bc-station-symbol">
          <Zap size={18} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 font-semibold leading-tight" title={station.name}>
            {station.name}
          </h3>
          <div className="bc-station-metadata">
            <span className="truncate" title={station.operator}>{station.operator}</span>
            {station.distanceKm != null && (
              <span title={stationCardContent.distanceLabel}>{station.distanceKm} {stationCardContent.distanceUnit}</span>
            )}
            {station.availablePorts != null && station.totalPorts != null && (
              <span className="text-brand-ink">{station.availablePorts}/{station.totalPorts} {stationCardContent.available}</span>
            )}
          </div>
        </div>
      </div>
      <div className="bc-station-specs">
        <div>
          <div>{station.priceRange ?? "—"}</div>
          <div className="bc-station-caption">{stationCardContent.perKwh}</div>
        </div>
        <div>
          <div>{station.powerRange?.replace("KW", "kW") ?? `${station.powerKw} kW`}</div>
          <div className="bc-station-caption">{station.connectors.join(" · ")}</div>
        </div>
        <a
          href={directionsUrl(station)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={stationCardContent.directions(station.name)}
          className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-brand text-foreground hover:bg-brand-hover"
        >
          <Navigation size={14} strokeWidth={2.5} />
        </a>
      </div>
      <div className="bc-station-footer">
        {station.reliabilityLabel ? (
          <span className="flex items-center gap-1 font-medium text-brand-ink">
            <ShieldCheck size={12} className="fill-brand-ink text-surface" aria-hidden />
            {station.reliabilityLabel}
          </span>
        ) : (
          <span className="truncate" title={station.address}>{station.address}</span>
        )}
        {station.rating != null && (
          <span className="flex shrink-0 items-center gap-1 text-caption font-semibold">
            <Star size={11} className="fill-rating text-rating" aria-label={stationCardContent.rating} />
            {station.rating}
          </span>
        )}
      </div>
    </article>
  );
}
