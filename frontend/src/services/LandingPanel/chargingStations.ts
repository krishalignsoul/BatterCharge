import { API_ENDPOINTS } from "@/config/endpoint";
import type { ChargingStationItem } from "@/types/common/station.types";

interface StationSearchResult {
  center: { lat: number; lng: number };
  stations: ChargingStationItem[];
}

export async function lookupStations(
  location: string,
  signal: AbortSignal,
): Promise<StationSearchResult | null> {
  const params = new URLSearchParams({ q: location });
  const response = await fetch(`${API_ENDPOINTS.chargers}?${params}`, { signal });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Station lookup failed");
  return response.json();
}
