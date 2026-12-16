"use client";

import { useCallback } from "react";
import { CurvedCarousel, StationCard } from "@/components/common";
import type { ChargingStationItem } from "@/types/common/station.types";

interface FindNearbyStationsListProps {
  stations: ChargingStationItem[];
  selectedStation: ChargingStationItem | null;
  onSelectStation: (station: ChargingStationItem | null) => void;
}

export function FindNearbyStationsList({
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
      label="Nearby stations"
      className="[--carousel-duration:500ms] [--carousel-max-width:358px] [--carousel-height:162.15px] [--carousel-curve:3px]"
      selectedIndex={stations.findIndex((s) => s.id === selectedStation?.id)}
      emptyMessage="No nearby stations found."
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
