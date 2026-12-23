import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const hero = {
  dockedGunSrc: ASSETS.images.dockedGun,
  sectionLabel: "One App. Every Charger.",
  titleLead: "Power every journey",
  titleAccent: "across India",
  subtitle:
    "One connected network for finding, charging and paying — plus the software and hardware to run your own charging business.",
  primaryCtaHref: LANDING_ROUTES.download,
  primaryCtaLabel: "Download the app",
  secondaryCtaHref: LANDING_ROUTES.contact,
  secondaryCtaLabel: "Talk to an expert",
  chargerImageSrc: ASSETS.images.heroChargerStation,
  chargerImageAlt: "BatterCharge dual-gun EV DC fast-charging cabinet",
} as const;
