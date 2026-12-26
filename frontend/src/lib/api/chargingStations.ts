import { CITY_PRESETS, CURATED_STATIONS } from "@/content/LandingPanel/FindNearby/findNearby";
import { haversineKm } from "@/lib/calculators";
import type { ChargingStationItem } from "@/lib/station.types";

interface StationSearchResult {
  center: { lat: number; lng: number };
  stations: ChargingStationItem[];
}

// Padded with spaces so only whole words match.
function toWords(text: string) {
  return ` ${text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
}

/** Searches the built-in stations by city, area or PIN code. Returns null when no place matches. */
export async function lookupStations(location: string): Promise<StationSearchResult | null> {
  const query = toWords(location);
  const place =
    CITY_PRESETS.find((city) => toWords(city.name) === query) ??
    CURATED_STATIONS.find((station) => toWords(`${station.name} ${station.address}`).includes(query)) ??
    CITY_PRESETS.find((city) => query.includes(toWords(city.name)));
  if (!place) return null;

  const { lat, lng } = place;
  const stations = CURATED_STATIONS.map((station) => ({
    ...station,
    distanceKm: haversineKm(lat, lng, station.lat, station.lng),
  })).sort((a, b) => a.distanceKm - b.distanceKm);

  return { center: { lat, lng }, stations };
}
