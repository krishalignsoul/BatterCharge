import { LANDING_ROUTES } from "@/constants/routes";
import { headerContent, navigation } from "@/content/LandingPanel";
import { FOOTER_DATA } from "@/content/LandingPanel/footer";

/**
 * Main header navigation items.
 */
export const navigationConfig = navigation;

/**
 * Header button configuration.
 */
export const headerCtaConfig = {
  partner: { label: headerContent.partner, href: LANDING_ROUTES.partner },
  download: { label: headerContent.downloadApp, shortLabel: headerContent.download, href: LANDING_ROUTES.download },
} as const;

/**
 * Footer grouped navigation columns.
 */
export const footerNavigationConfig = FOOTER_DATA.columns;
