import "server-only";

export const GOOGLE_MAPS_SERVER_KEY = process.env.GOOGLE_MAPS_API_KEY?.trim() || "";

export const STORE_URLS = {
  apple: process.env.APP_STORE_URL?.trim(),
  google: process.env.GOOGLE_PLAY_URL?.trim(),
} as const;
