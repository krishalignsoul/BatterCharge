import { Building2, CarFront, Mail, PlugZap } from "lucide-react";
import { siteConfig } from "@/config/landingpanel/site.config";

export const PARTNER_OPPORTUNITIES = [
  { icon: Building2, title: "Put a charger at your place", detail: "Let people charge at your hotel, office or car park." },
  { icon: PlugZap, title: "Connect your network", detail: "Help more drivers find the charging stations you already have." },
  { icon: CarFront, title: "Charge your company’s vehicles", detail: "Plan charging for all your EVs and drivers." },
  { icon: Mail, title: "Email", detail: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
] as const;

export const PARTNERSHIP_DATA = {
  titleLead: "Partner",
  titleAccent: "with us",
  description: "Tell us where your business is and how you want to offer EV charging to your customers or drivers.",
} as const;
