/**
 * Centralized BatterCharge site configuration.
 */
export const siteConfig = {
  name: "BatterCharge",
  tagline: "One app for every EV charger",
  title: "Home",
  description:
    "Find EV chargers near you, book a time and pay, all in one app. BatterCharge works with many charging networks across India.",
  copyright: "© 2026 BATTERCHARGE. ALL RIGHTS RESERVED.",
  contact: {
    email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "info@battercharge.com",
  },
  stores: {
    ios: process.env.NEXT_PUBLIC_APP_STORE_URL?.trim(),
    android: process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL?.trim(),
  },
  socials: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim(),
    x: process.env.NEXT_PUBLIC_X_URL?.trim(),
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim(),
  },
} as const;

export type SiteConfig = typeof siteConfig;
