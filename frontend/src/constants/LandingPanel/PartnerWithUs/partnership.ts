import { Building2, CarFront, PlugZap } from "lucide-react";

export const PARTNER_OPPORTUNITIES = [
  { icon: Building2, title: "Host a charger", detail: "Offer charging at your hotel, workplace or parking facility." },
  { icon: PlugZap, title: "Connect your network", detail: "Help drivers find your existing charging stations." },
  { icon: CarFront, title: "Charge your fleet", detail: "Plan charging for your vehicles and drivers." },
];

export const PARTNERSHIP_DATA = {
  titleLead: "Partner",
  titleAccent: "with us",
  description: "Tell us where you operate and how you’d like to bring EV charging to your customers or drivers.",
} as const;
