export const DOWNLOAD_STORES = [
  { name: "App Store", url: process.env.APP_STORE_URL, search: "https://apps.apple.com/in/search?term=BatterCharge" },
  { name: "Google Play", url: process.env.GOOGLE_PLAY_URL, search: "https://play.google.com/store/search?q=BatterCharge&c=apps" },
];

export const HOME_DOWNLOAD_DATA = {
  titleLead: "Download",
  description: "Find nearby chargers, compare prices and manage your charging sessions.",
  open: "Open",
  search: "Search",
} as const;
