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

export const FIND_NEARBY_DATA = {
  badge: "LIVE STATION LOCATOR",
  titleLead: "Find nearby",
  titleAccent: "EV chargers",
  subtitle:
    "Search by city, area or pincode to compare charging speeds, connectors and prices.",
  buttonLabel: "Find chargers",
  locationError: "Location not found. Try a city, area or pincode.",
  lookupError: "Couldn’t load stations. Please try again.",
  searchPlaceholder: "Search city, area, or pincode (e.g. Surat, Bandra, Indiranagar)...",
  nearMeLabel: "Use My Location",
  connectors: ["All", "CCS2", "Type 2", "CHAdeMO"] as const,
} as const;

export const CITY_PRESETS: CityPreset[] = [
  { name: "Surat", lat: 21.1702, lng: 72.8311 },
  { name: "Ahmedabad", lat: 23.0225, lng: 72.5714 },
  { name: "Mumbai", lat: 19.076, lng: 72.8777 },
  { name: "Pune", lat: 18.5204, lng: 73.8567 },
  { name: "Bengaluru", lat: 12.9716, lng: 77.5946 },
  { name: "Delhi", lat: 28.6139, lng: 77.209 },
];

const smcCharger = {
  operator: "SMC",
  connectors: ["CCS2", "CHAdeMO", "Type 2"],
  powerKw: 50,
  powerRange: "22–50 kW",
  priceRange: "₹14 + GST",
  status: "Fast DC",
} satisfies Pick<ChargingStationItem, "operator" | "connectors" | "powerKw" | "powerRange" | "priceRange" | "status">;

export const CURATED_STATIONS: ChargingStationItem[] = [
  {
    id: "surat-vesu-1",
    name: "BatterCharge Hub — Vesu VIP Road",
    operator: "TATA",
    address: "VIP Road, Vesu, Surat, Gujarat 395007",
    lat: 21.1426,
    lng: 72.7853,
    connectors: ["CCS2", "Type 2"],
    powerKw: 120,
    powerRange: "30-120 KW",
    availablePorts: 3,
    totalPorts: 4,
    priceRange: "₹18-50",
    reliabilityLabel: "Highly Reliable",
    status: "Available",
    rating: 4.9,
  },
  {
    id: "surat-adajan-2",
    name: "Jio-bp Pulse Superhub — Adajan",
    operator: "Jio-bp Pulse",
    address: "LP Savani Road, Adajan, Surat, Gujarat 395009",
    lat: 21.1965,
    lng: 72.7933,
    connectors: ["CCS2", "CHAdeMO"],
    powerKw: 120,
    powerRange: "30-120 KW",
    availablePorts: 4,
    totalPorts: 6,
    priceRange: "₹18-50",
    reliabilityLabel: "Highly Reliable",
    status: "Fast DC",
    rating: 4.8,
  },
  {
    id: "surat-piplod-3",
    name: "ChargeZone Express — VR Mall Piplod",
    operator: "ChargeZone",
    address: "Dumas Road, Piplod, Surat, Gujarat 395007",
    lat: 21.1459,
    lng: 72.7681,
    connectors: ["CCS2", "Type 2"],
    powerKw: 60,
    powerRange: "30-60 KW",
    availablePorts: 2,
    totalPorts: 4,
    priceRange: "₹16-24",
    reliabilityLabel: "Highly Reliable",
    status: "24/7 Open",
    rating: 4.7,
  },
  // https://www.suratmunicipal.gov.in/Information/EVChargingStations
  // https://beeindia.gov.in/WriteReadData/RTF1984/EV_PCS_Data_29277.pdf (pp. 176–179)
  {
    id: "surat-smc-parley-point",
    name: "Parley Point Bridge",
    address: "Below Parley Point Bridge, Surat Dumas Road, Surat",
    lat: 21.174802,
    lng: 72.794563,
    ...smcCharger,
  },
  {
    id: "surat-smc-katargam",
    name: "Katargam Community Hall",
    address: "Vastadevi Road, Katargam, Surat",
    lat: 21.21715,
    lng: 72.834451,
    ...smcCharger,
  },
  {
    id: "surat-smc-night-food-plaza",
    name: "Night Food Plaza",
    address: "Lake View Garden parking, Piplod, Surat",
    lat: 21.163531,
    lng: 72.781095,
    ...smcCharger,
  },
  {
    id: "surat-smc-sanjeev-kumar",
    name: "Sanjeev Kumar Auditorium",
    address: "Behind Rajhans Cinema, Pal, Surat",
    lat: 21.18581,
    lng: 72.784725,
    ...smcCharger,
  },
  {
    id: "surat-smc-sarthana",
    name: "Sarthana Nature Park",
    address: "Sarthana Jakat Naka, Surat–Kamrej Road, Surat",
    lat: 21.230115,
    lng: 72.898626,
    ...smcCharger,
  },
  {
    id: "surat-smc-ved-road",
    name: "SMC Health Club",
    address: "Ved Road, Surat",
    lat: 21.2211,
    lng: 72.822063,
    ...smcCharger,
  },
  {
    id: "surat-smc-dumbhal",
    name: "South East Zone Office",
    address: "Model Town Road, Dumbhal, Surat",
    lat: 21.183735,
    lng: 72.86,
    ...smcCharger,
  },
  {
    id: "ahm-sg-1",
    name: "Statiq Fast Hub — SG Highway",
    operator: "Statiq",
    address: "Sarkhej - Gandhinagar Hwy, Bodakdev, Ahmedabad 380054",
    lat: 23.0387,
    lng: 72.5119,
    connectors: ["CCS2", "Type 2"],
    powerKw: 60,
    powerRange: "30-60 KW",
    availablePorts: 3,
    totalPorts: 4,
    priceRange: "₹18-26",
    reliabilityLabel: "Highly Reliable",
    status: "Available",
    rating: 4.8,
  },
  {
    id: "ahm-sindhu-2",
    name: "Zeon Charging Plaza — Sindhu Bhavan",
    operator: "Zeon",
    address: "Sindhu Bhavan Marg, PRL Colony, Ahmedabad 380059",
    lat: 23.0401,
    lng: 72.5024,
    connectors: ["CCS2", "CHAdeMO"],
    powerKw: 120,
    powerRange: "60-120 KW",
    availablePorts: 5,
    totalPorts: 6,
    priceRange: "₹20-45",
    reliabilityLabel: "Highly Reliable",
    status: "Fast DC",
    rating: 4.9,
  },
  {
    id: "mum-bkc-1",
    name: "Tata Power EZ Charge — BKC",
    operator: "TATA",
    address: "G Block BKC, Bandra East, Mumbai 400051",
    lat: 19.0653,
    lng: 72.8681,
    connectors: ["CCS2", "Type 2"],
    powerKw: 60,
    powerRange: "30-60 KW",
    availablePorts: 3,
    totalPorts: 4,
    priceRange: "₹18-32",
    reliabilityLabel: "Highly Reliable",
    status: "Available",
    rating: 4.8,
  },
  {
    id: "mum-worli-2",
    name: "Shell Recharge — Lower Parel",
    operator: "Shell",
    address: "Senapati Bapat Marg, Lower Parel, Mumbai 400013",
    lat: 19.0008,
    lng: 72.8277,
    connectors: ["CCS2", "CHAdeMO"],
    powerKw: 120,
    powerRange: "30-120 KW",
    availablePorts: 4,
    totalPorts: 4,
    priceRange: "₹22-48",
    reliabilityLabel: "Highly Reliable",
    status: "Fast DC",
    rating: 4.7,
  },
  {
    id: "pune-kp-1",
    name: "Fortum Charge & Drive — Koregaon Park",
    operator: "Glida",
    address: "Lane 7, Koregaon Park, Pune 411001",
    lat: 18.5362,
    lng: 73.894,
    connectors: ["CCS2", "Type 2"],
    powerKw: 60,
    powerRange: "30-60 KW",
    availablePorts: 2,
    totalPorts: 3,
    priceRange: "₹17-28",
    reliabilityLabel: "Highly Reliable",
    status: "24/7 Open",
    rating: 4.8,
  },
  {
    id: "blr-ind-1",
    name: "Ather & BatterCharge Corridor — Indiranagar",
    operator: "Ather",
    address: "100 Feet Road, Indiranagar, Bengaluru 560038",
    lat: 12.9784,
    lng: 77.6408,
    connectors: ["CCS2", "Type 2"],
    powerKw: 60,
    powerRange: "30-60 KW",
    availablePorts: 3,
    totalPorts: 4,
    priceRange: "₹18-30",
    reliabilityLabel: "Highly Reliable",
    status: "Available",
    rating: 4.9,
  },
  {
    id: "del-cp-1",
    name: "BluSmart & Statiq Supercharger — Connaught Place",
    operator: "Statiq",
    address: "Outer Circle, Connaught Place, New Delhi 110001",
    lat: 28.6315,
    lng: 77.2167,
    connectors: ["CCS2", "CHAdeMO"],
    powerKw: 120,
    powerRange: "30-120 KW",
    availablePorts: 5,
    totalPorts: 8,
    priceRange: "₹18-42",
    reliabilityLabel: "Highly Reliable",
    status: "24/7 Open",
    rating: 4.7,
  },
];
