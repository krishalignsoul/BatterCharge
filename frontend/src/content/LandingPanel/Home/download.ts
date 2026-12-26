import { siteConfig } from "@/config/landingpanel/site.config";

export const download = {
  titleLead: "Download",
  description: "Find chargers near you, compare prices and manage your charging in one app.",
  open: "Open",
  search: "Search",
  stores: [
    { name: "App Store", url: siteConfig.stores.ios || process.env.APP_STORE_URL?.trim(), search: "https://apps.apple.com/in/search?term=BatterCharge" },
    { name: "Google Play", url: siteConfig.stores.android || process.env.GOOGLE_PLAY_URL?.trim(), search: "https://play.google.com/store/search?q=BatterCharge&c=apps" },
  ],
} as const;
