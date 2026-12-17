import { getJson } from "./client";
import { API_ENDPOINTS } from "./endpoints";
import type { ChargingStationItem } from "@/types/station.types";

interface StationSearchResult {
  center: { lat: number; lng: number };
  stations: ChargingStationItem[];
}

export async function lookupStations(
  location: string,
  signal: AbortSignal,
): Promise<StationSearchResult | null> {
  const params = new URLSearchParams({ q: location });
  return getJson<StationSearchResult>(`${API_ENDPOINTS.chargers}?${params}`, signal);
}
