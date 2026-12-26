"use client";

import { tripPlannerContent } from "@/content/LandingPanel/FindNearby/tripPlanner";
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

export default function TripPlanner({
  start = tripPlannerContent.currentLocation, destination, vehicle, recent, status,
  onHistory, onEditLocation, onSwap, onModify, onClear, onRecent,
}: TripPlannerProps) {
  const [showStatus, setShowStatus] = useState(false);

  return (
    <section className="bc-trip-theme" aria-label={tripPlannerContent.label}>
      <div className="bc-trip-stack">
        <header className="bc-trip-heading">
          <h2 className="bc-trip-title">{tripPlannerContent.title}</h2>
          <button type="button" className="bc-trip-circle bc-trip-large" aria-label={tripPlannerContent.history} onClick={onHistory}>
            <History size={18} strokeWidth={2.25} />
          </button>
        </header>
        <div className="bc-trip-tabs" role="group" aria-label={tripPlannerContent.view}>
          <button type="button" aria-pressed={!showStatus} onClick={() => setShowStatus(false)}>{tripPlannerContent.newTrip}</button>
          <button type="button" aria-pressed={showStatus} onClick={() => setShowStatus(true)}>{tripPlannerContent.status}</button>
        </div>
        {showStatus ? status : (
          <>
            <div className="bc-trip-card bc-trip-route">
              <button type="button" className="bc-trip-row" onClick={() => onEditLocation("start")}>
                <span className="bc-trip-circle bc-trip-current"><LocateFixed size={18} /></span>
                <span className="bc-trip-details">
                  <span className="bc-trip-label">{tripPlannerContent.start}</span>
                  <span className="bc-trip-value">{start}</span>
                </span>
              </button>
              <div className="bc-trip-divider" />
              <button type="button" className="bc-trip-row" onClick={() => onEditLocation("destination")}>
                <span className="bc-trip-circle"><MapPin size={18} strokeWidth={2.25} /></span>
                <span className="bc-trip-details">
                  <span className="bc-trip-label">{tripPlannerContent.destination}</span>
                  <span className={destination ? "bc-trip-value" : "bc-trip-value bc-trip-placeholder"}>
                    {destination || tripPlannerContent.destinationPrompt}
                  </span>
                </span>
              </button>
              <button type="button" className="bc-trip-circle bc-trip-swap" aria-label={tripPlannerContent.swap} onClick={onSwap}>
                <ArrowDownUp size={16} strokeWidth={2.5} />
              </button>
            </div>
            <div className="bc-trip-card bc-trip-row">
              <span className="bc-trip-circle bc-trip-large"><CarFront size={20} /></span>
              <div className="bc-trip-details">
                <span className="bc-trip-label">{vehicle.name}</span>
                <div className="bc-trip-label">
                  <strong className="bc-trip-range">{vehicle.rangeKm} {tripPlannerContent.distanceUnit}</strong>
                  {tripPlannerContent.rangeAt} {vehicle.batteryPercent}%
                </div>
              </div>
              <button type="button" className="bc-trip-action" onClick={onModify}>{tripPlannerContent.modify}</button>
            </div>
            {recent.length > 0 && (
              <>
                <div className="bc-trip-heading">
                  <h3 className="bc-trip-recent">{tripPlannerContent.recent}</h3>
                  <button type="button" className="bc-trip-action" onClick={onClear}>{tripPlannerContent.clear}</button>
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
