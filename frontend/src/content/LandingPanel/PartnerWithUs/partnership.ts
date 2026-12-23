import { Building2, CarFront, Mail, PlugZap } from "lucide-react";
import { siteConfig } from "@/config/landingpanel/site.config";

export const PARTNER_OPPORTUNITIES = [
  { icon: Building2, title: "Host a charger", detail: "Offer charging at your hotel, workplace or parking facility." },
  { icon: PlugZap, title: "Connect your network", detail: "Help drivers find your existing charging stations." },
  { icon: CarFront, title: "Charge your fleet", detail: "Plan charging for your vehicles and drivers." },
  { icon: Mail, title: "Email", detail: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
] as const;

export const PARTNERSHIP_DATA = {
  titleLead: "Partner",
  titleAccent: "with us",
  description: "Tell us where you operate and how you’d like to bring EV charging to your customers or drivers.",
} as const;
