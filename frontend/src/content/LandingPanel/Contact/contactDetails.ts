import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/landingpanel/site.config";

const email = siteConfig.contact.email;

const address = "714, Royal Trade Centre, Opp. Star Bazar, Pal-Hazira Road, Adajan Gam, Surat, Gujarat 395009, India";
const mapQuery = encodeURIComponent(address);
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const CONTACT_DETAILS = [
  { icon: MapPin, label: "Address", value: address, href: mapsUrl },
  { icon: Phone, label: "Phone", value: "+91 85118 54547", href: "tel:+918511854547" },
  { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
  { icon: Clock, label: "Office hours", value: "Mon–Sat, 10:00 AM–6:30 PM IST" },
];

export const OFFICE_MAP = { mapsUrl, embedUrl: `https://maps.google.com/maps?q=${mapQuery}&z=17&output=embed` };

export const CONTACT_DETAILS_DATA = {
  titleLead: "Contact",
  titleAccent: "details",
} as const;
