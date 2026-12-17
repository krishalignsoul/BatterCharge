import {
  CalendarClock,
  Car,
  ChartNoAxesColumn,
  MapPin,
  Milestone,
  PlugZap,
  Route,
  Search,
  SlidersHorizontal,
} from "lucide-react";

// Screen numbers follow the BatterCharge mobile prototype.
export const CHARGING_FEATURES = [
  {
    screen: 6,
    icon: MapPin,
    title: "Nearby stations",
    text: "Check the map for available chargers, prices and charging speeds near you.",
  },
  {
    screen: 8,
    icon: Search,
    title: "Station search",
    text: "Search by station, location, company or charger ID, or revisit a recent search.",
  },
  {
    screen: 15,
    icon: SlidersHorizontal,
    title: "Charger filters",
    text: "Filter by vehicle, power, availability and price.",
  },
  {
    screen: 17,
    icon: Route,
    title: "Trip planner",
    text: "Enter your destination and plan around your EV’s remaining range.",
  },
  {
    screen: 29,
    icon: Milestone,
    title: "Suggested routes",
    text: "Check suggested stops, battery levels on arrival and charging times.",
  },
  {
    screen: 35,
    icon: PlugZap,
    title: "Charger details",
    text: "Compare connectors, charging speeds and prices per kWh at a station.",
  },
  {
    screen: 39,
    icon: CalendarClock,
    title: "Book a slot",
    text: "Choose a date and an open time slot to reserve your connector.",
  },
  {
    screen: 55,
    icon: Car,
    title: "Add your EV",
    text: "Enter your registration number or select your EV’s make and model.",
  },
  {
    screen: 61,
    icon: ChartNoAxesColumn,
    title: "Charging activity",
    text: "Review your bookings, monthly energy use and charging costs.",
  },
] as const;

export const FEATURE_LIST_DATA = {
  titleLead: "From finding a charger to",
  titleAccent: "tracking costs",
} as const;
