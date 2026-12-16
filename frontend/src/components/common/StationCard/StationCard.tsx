"use client";

import { Navigation, ShieldCheck, Star, Zap } from "lucide-react";
import type { ChargingStationItem } from "@/types/common/station.types";
import { directionsUrl } from "@/services/common/directionsUrl";
import cardTheme from "@/styles/common/Card/Card.module.css";
import styles from "@/styles/common/StationCard/StationCard.module.css";

export interface StationCardProps {
  station: ChargingStationItem;
  selected: boolean;
  onSelectStation: (station: ChargingStationItem | null) => void;
}

export function StationCard({ station, selected, onSelectStation }: StationCardProps) {
  return (
    <article className={`${cardTheme.card} ${styles.content}`}>
      <button
        type="button"
        aria-pressed={selected}
        aria-label={`Focus ${station.name} on map`}
        onClick={() => onSelectStation(selected ? null : station)}
        className="absolute inset-0 cursor-pointer rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground aria-pressed:ring-2 aria-pressed:ring-brand aria-pressed:ring-inset"
      />
      <div className={styles.header}>
        <span className={styles.symbol}>
          <Zap size={18} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 font-semibold leading-tight" title={station.name}>
            {station.name}
          </h3>
          <div className={styles.metadata}>
            <span className="truncate" title={station.operator}>{station.operator}</span>
            {station.distanceKm != null && (
              <span title="Distance from city centre">{station.distanceKm} km</span>
            )}
            {station.availablePorts != null && station.totalPorts != null && (
              <span className="text-brand-ink">{station.availablePorts}/{station.totalPorts} Available</span>
            )}
          </div>
        </div>
      </div>
      <div className={styles.specs}>
        <div>
          <div>{station.priceRange ?? "—"}</div>
          <div className={styles.caption}>per kWh</div>
        </div>
        <div>
          <div>{station.powerRange?.replace("KW", "kW") ?? `${station.powerKw} kW`}</div>
          <div className={styles.caption}>{station.connectors.join(" · ")}</div>
        </div>
        <a
          href={directionsUrl(station)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get directions to ${station.name}`}
          className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-brand text-foreground hover:bg-brand-hover"
        >
          <Navigation size={14} strokeWidth={2.5} />
        </a>
      </div>
      <div className={styles.footer}>
        {station.reliabilityLabel ? (
          <span className="flex items-center gap-1 font-medium text-brand-ink">
            <ShieldCheck size={12} className="fill-brand-ink text-surface" aria-hidden />
            {station.reliabilityLabel}
          </span>
        ) : (
          <span className="truncate" title={station.address}>{station.address}</span>
        )}
        {station.rating != null && (
          <span className="flex shrink-0 items-center gap-1 text-xs font-semibold">
            <Star size={11} className="fill-rating text-rating" aria-label="Rating" />
            {station.rating}
          </span>
        )}
      </div>
    </article>
  );
}
