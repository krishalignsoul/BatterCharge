"use client";

import { findNearbySearchSectionContent as content } from "@/content/LandingPanel/FindNearby/findNearbySearchSection";
import { useCallback } from "react";
import CurvedCarousel from "@/components/CurvedCarousel/CurvedCarousel";
import StationCard from "./StationCard";
import type { ChargingStationItem } from "@/lib/station.types";

interface FindNearbyStationsListProps {
  stations: ChargingStationItem[];
  selectedStation: ChargingStationItem | null;
  onSelectStation: (station: ChargingStationItem | null) => void;
}

export default function FindNearbyStationsList({
  stations,
  selectedStation,
  onSelectStation,
}: FindNearbyStationsListProps) {
  const focusStation = useCallback((index: number) => {
    onSelectStation(stations[index]);
  }, [stations, onSelectStation]);

  return (
    <CurvedCarousel
      onIndexChange={focusStation}
      wrapInCard={false}
      intervalMs={0}
      label={content.stationsLabel}
      className="[--carousel-duration:500ms] [--carousel-max-width:358px] [--carousel-height:162.15px] [--carousel-curve:3px]"
      selectedIndex={stations.findIndex((s) => s.id === selectedStation?.id)}
      emptyMessage={content.emptyMessage}
    >
      {stations.map((station) => (
        <StationCard
          key={station.id}
          station={station}
          selected={station.id === selectedStation?.id}
          onSelectStation={onSelectStation}
        />
      ))}
    </CurvedCarousel>
  );
}
