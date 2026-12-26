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
    title: "Stations near you",
    text: "Look at the map to see available chargers near you, with their prices and charging speeds.",
  },
  {
    screen: 8,
    icon: Search,
    title: "Search for a station",
    text: "Search by station name, place, company or charger ID. You can also open a recent search.",
  },
  {
    screen: 15,
    icon: SlidersHorizontal,
    title: "Filter chargers",
    text: "Show only the chargers you want. Filter by vehicle, power, price or availability.",
  },
  {
    screen: 17,
    icon: Route,
    title: "Trip planner",
    text: "Tell us where you are going. We plan the trip using the distance your EV can still go.",
  },
  {
    screen: 29,
    icon: Milestone,
    title: "Suggested routes",
    text: "See where to stop, how much battery you will have there and how long to charge.",
  },
  {
    screen: 35,
    icon: PlugZap,
    title: "Charger details",
    text: "Compare the plugs, charging speeds and prices per unit (kWh) at a station.",
  },
  {
    screen: 39,
    icon: CalendarClock,
    title: "Book a slot",
    text: "Choose a date and an available time to book your charger.",
  },
  {
    screen: 55,
    icon: Car,
    title: "Add your EV",
    text: "Type your vehicle number, or choose your EV’s brand and model.",
  },
  {
    screen: 61,
    icon: ChartNoAxesColumn,
    title: "Your charging history",
    text: "See your bookings, how much you charge each month and what it costs.",
  },
] as const;

export const FEATURE_LIST_DATA = {
  titleLead: "From finding a charger to",
  titleAccent: "checking your costs",
} as const;
