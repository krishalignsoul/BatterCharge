import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const hero = {
  dockedGunSrc: ASSETS.images.dockedGun,
  sectionLabel: "One App. Every Charger.",
  titleLead: "Charge your EV",
  titleAccent: "across India",
  subtitle:
    "Find a charger, book a time and pay, all in one app. Want to open your own charging station? We have the software and hardware you need.",
  primaryCtaHref: LANDING_ROUTES.download,
  primaryCtaLabel: "Download the app",
  secondaryCtaHref: LANDING_ROUTES.contact,
  secondaryCtaLabel: "Talk to our team",
  chargerImageSrc: ASSETS.images.heroChargerStation,
  chargerImageAlt: "BatterCharge dual-gun EV DC fast-charging cabinet",
} as const;
