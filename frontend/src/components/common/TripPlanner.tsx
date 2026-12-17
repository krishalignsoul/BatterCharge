"use client";

import { useState, type ReactNode } from "react";
import { ArrowDownUp, ArrowUpRight, CarFront, History, LocateFixed, MapPin } from "lucide-react";

export interface TripPlannerProps {
  start?: string;
  destination?: string;
  vehicle: { name: string; rangeKm: number; batteryPercent: number };
  recent: readonly { id: string; title: string; detail: string }[];
  status: ReactNode;
  onHistory: () => void;
  onEditLocation: (field: "start" | "destination") => void;
  onSwap: () => void;
  onModify: () => void;
  onClear: () => void;
  onRecent: (id: string) => void;
}

export function TripPlanner({
  start = "Current location", destination, vehicle, recent, status,
  onHistory, onEditLocation, onSwap, onModify, onClear, onRecent,
}: TripPlannerProps) {
  const [showStatus, setShowStatus] = useState(false);

  return (
    <section className="bc-trip-theme" aria-label="Trip planner">
      <div className="bc-trip-stack">
        <header className="bc-trip-heading">
          <h2 className="bc-trip-title">Trip Planner</h2>
          <button type="button" className="bc-trip-circle bc-trip-large" aria-label="Trip history" onClick={onHistory}>
            <History size={18} strokeWidth={2.25} />
          </button>
        </header>
        <div className="bc-trip-tabs" role="group" aria-label="Trip view">
          <button type="button" aria-pressed={!showStatus} onClick={() => setShowStatus(false)}>New Trip</button>
          <button type="button" aria-pressed={showStatus} onClick={() => setShowStatus(true)}>Trip Status</button>
        </div>
        {showStatus ? status : (
          <>
            <div className="bc-trip-card bc-trip-route">
              <button type="button" className="bc-trip-row" onClick={() => onEditLocation("start")}>
                <span className="bc-trip-circle bc-trip-current"><LocateFixed size={18} /></span>
                <span className="bc-trip-details">
                  <span className="bc-trip-label">Starting point</span>
                  <span className="bc-trip-value">{start}</span>
                </span>
              </button>
              <div className="bc-trip-divider" />
              <button type="button" className="bc-trip-row" onClick={() => onEditLocation("destination")}>
                <span className="bc-trip-circle"><MapPin size={18} strokeWidth={2.25} /></span>
                <span className="bc-trip-details">
                  <span className="bc-trip-label">Destination</span>
                  <span className={destination ? "bc-trip-value" : "bc-trip-value bc-trip-placeholder"}>
                    {destination || "Where are you going?"}
                  </span>
                </span>
              </button>
              <button type="button" className="bc-trip-circle bc-trip-swap" aria-label="Swap locations" onClick={onSwap}>
                <ArrowDownUp size={16} strokeWidth={2.5} />
              </button>
            </div>
            <div className="bc-trip-card bc-trip-row">
              <span className="bc-trip-circle bc-trip-large"><CarFront size={20} /></span>
              <div className="bc-trip-details">
                <span className="bc-trip-label">{vehicle.name}</span>
                <div className="bc-trip-label">
                  <strong className="bc-trip-range">{vehicle.rangeKm} km</strong>
                  range at {vehicle.batteryPercent}%
                </div>
              </div>
              <button type="button" className="bc-trip-action" onClick={onModify}>Modify</button>
            </div>
            {recent.length > 0 && (
              <>
                <div className="bc-trip-heading">
                  <h3 className="bc-trip-recent">Recent searches</h3>
                  <button type="button" className="bc-trip-action" onClick={onClear}>Clear</button>
                </div>
                <div className="bc-trip-card bc-trip-history">
                  {recent.map((item) => (
                    <button type="button" key={item.id} className="bc-trip-row" onClick={() => onRecent(item.id)}>
                      <span className="bc-trip-circle"><History size={18} /></span>
                      <span className="bc-trip-details">
                        <span className="bc-trip-value">{item.title}</span>
                        <span className="bc-trip-label">{item.detail}</span>
                      </span>
                      <ArrowUpRight className="bc-trip-placeholder" size={18} />
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
