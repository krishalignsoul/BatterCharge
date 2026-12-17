export type ChargerConnector = "CCS2" | "Type 2" | "CHAdeMO";

export interface ChargingStationItem {
  id: string;
  placeId?: string;
  name: string;
  operator: string;
  address: string;
  lat: number;
  lng: number;
  connectors: ChargerConnector[];
  powerKw: number;
  powerRange?: string;
  availablePorts?: number;
  totalPorts?: number;
  priceRange?: string;
  reliabilityLabel?: string;
  status: "Available" | "Fast DC" | "24/7 Open";
  distanceKm?: number;
  rating?: number;
}

export interface CityPreset {
  name: string;
  lat: number;
  lng: number;
}
