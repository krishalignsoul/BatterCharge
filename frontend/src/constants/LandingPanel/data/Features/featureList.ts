import { BatteryCharging, CalendarClock, MapPin, PlugZap, Route, Wallet } from "lucide-react";

export const CHARGING_FEATURES = [
  { screen: "nearby", icon: MapPin, title: "Nearby chargers", text: "Check which stations have a free port before you leave." },
  { screen: "connectors", icon: PlugZap, title: "Connector types", text: "Compare plug types, charging speeds and prices per kWh." },
  { screen: "trip", icon: Route, title: "Trip planning", text: "Plan charging stops around your route and remaining range." },
  { screen: "booking", icon: CalendarClock, title: "Slot booking", text: "Pick a connector and reserve the time you need at the station." },
  { screen: "live", icon: BatteryCharging, title: "Live charging", text: "Follow your battery level, charging speed and running cost." },
  { screen: "wallet", icon: Wallet, title: "Wallet and UPI", text: "Top up with UPI and review your receipts after each charge." },
] as const;

export const FEATURE_LIST_DATA = {
  titleLead: "From your first stop to",
  titleAccent: "your receipt",
} as const;
