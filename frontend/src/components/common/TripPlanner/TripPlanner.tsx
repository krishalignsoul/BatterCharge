"use client";

import { useState, type ReactNode } from "react";
import { ArrowDownUp, ArrowUpRight, CarFront, History, LocateFixed, MapPin } from "lucide-react";
import "@fontsource-variable/outfit";
import styles from "../Theme/AeroTrip.module.css";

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
    <section className={styles.theme} aria-label="Trip planner">
      <div className={styles.stack}>
        <header className={styles.heading}>
          <h2 className={styles.title}>Trip Planner</h2>
          <button type="button" className={`${styles.circle} ${styles.large}`} aria-label="Trip history" onClick={onHistory}>
            <History size={18} strokeWidth={2.25} />
          </button>
        </header>
        <div className={styles.tabs} role="group" aria-label="Trip view">
          <button type="button" aria-pressed={!showStatus} onClick={() => setShowStatus(false)}>New Trip</button>
          <button type="button" aria-pressed={showStatus} onClick={() => setShowStatus(true)}>Trip Status</button>
        </div>
        {showStatus ? status : (
          <>
            <div className={`${styles.card} ${styles.route}`}>
              <button type="button" className={styles.row} onClick={() => onEditLocation("start")}>
                <span className={`${styles.circle} ${styles.current}`}><LocateFixed size={18} /></span>
                <span className={styles.details}>
                  <span className={styles.label}>Starting point</span>
                  <span className={styles.value}>{start}</span>
                </span>
              </button>
              <div className={styles.divider} />
              <button type="button" className={styles.row} onClick={() => onEditLocation("destination")}>
                <span className={styles.circle}><MapPin size={18} strokeWidth={2.25} /></span>
                <span className={styles.details}>
                  <span className={styles.label}>Destination</span>
                  <span className={destination ? styles.value : `${styles.value} ${styles.placeholder}`}>
                    {destination || "Where are you going?"}
                  </span>
                </span>
              </button>
              <button type="button" className={`${styles.circle} ${styles.swap}`} aria-label="Swap locations" onClick={onSwap}>
                <ArrowDownUp size={16} strokeWidth={2.5} />
              </button>
            </div>
            <div className={`${styles.card} ${styles.row}`}>
              <span className={`${styles.circle} ${styles.large}`}><CarFront size={20} /></span>
              <div className={styles.details}>
                <span className={styles.label}>{vehicle.name}</span>
                <div className={styles.label}>
                  <strong className={styles.range}>{vehicle.rangeKm} km</strong>
                  range at {vehicle.batteryPercent}%
                </div>
              </div>
              <button type="button" className={styles.action} onClick={onModify}>Modify</button>
            </div>
            {recent.length > 0 && (
              <>
                <div className={styles.heading}>
                  <h3 className={styles.recent}>Recent searches</h3>
                  <button type="button" className={styles.action} onClick={onClear}>Clear</button>
                </div>
                <div className={`${styles.card} ${styles.history}`}>
                  {recent.map((item) => (
                    <button type="button" key={item.id} className={styles.row} onClick={() => onRecent(item.id)}>
                      <span className={styles.circle}><History size={18} /></span>
                      <span className={styles.details}>
                        <span className={styles.value}>{item.title}</span>
                        <span className={styles.label}>{item.detail}</span>
                      </span>
                      <ArrowUpRight className={styles.placeholder} size={18} />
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
