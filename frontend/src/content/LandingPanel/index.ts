import type { NavItem } from "@/lib/landing.types";
import { LANDING_ROUTES } from "@/constants/routes";

export const navigation: NavItem[] = [
  { label: "Features", href: LANDING_ROUTES.features },
  { label: "Find Near By", href: LANDING_ROUTES.findNearby },
  { label: "Contact Us", href: LANDING_ROUTES.contact },
  { label: "About Us", href: LANDING_ROUTES.about },
  { label: "Blog", href: LANDING_ROUTES.blog },
];

export const headerContent = {
  primary: "Primary",
  partner: "Partner with us",
  download: "Download",
  close: "Close navigation",
  open: "Open navigation",
} as const;
