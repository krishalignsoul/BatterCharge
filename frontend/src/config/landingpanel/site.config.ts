export const siteConfig = {
  name: "BatterCharge",
  tagline: "One app for every EV charger",
  copyright: "© 2026 BATTERCHARGE. ALL RIGHTS RESERVED.",
  title: "BatterCharge — One App for Every EV Charger",
  description:
    "All your EV charging, simplified and connected. Discover, charge, and pay across EV charging networks with BatterCharge.",
  contact: {
    email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "info@battercharge.com",
  },
  stores: {
    ios: process.env.NEXT_PUBLIC_APP_STORE_URL?.trim(),
    android: process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL?.trim(),
  },
} as const;

export type SiteConfig = typeof siteConfig;
