import type { AppFeatureChip, StatItem } from "@/lib/landing.types";

// Supporting copy for the home page facts and download sections.
export const IMPACT_DATA = {
  headline: "Easy charging for every EV driver",
  subtitle:
    "One app for EV charging across India. No need for many apps, and less worry about broken chargers or running out of battery on the highway.",
  stats: [
    { value: "5,000+", label: "Charging stations" },
    { value: "100+", label: "Cities" },
    { value: "1M+", label: "Units (kWh) of charging" },
  ] satisfies StatItem[],
} as const;

export const APP_FEATURES_DATA = {
  title: "What can you do with BatterCharge?",
  subtitle:
    "Everything you need for daily trips and long highway drives, in one simple app.",
  leftFeatures: [
    { label: "Fast Chargers", icon: "zap" },
    { label: "Slot Booking", icon: "calendar" },
    { label: "Route Planner", icon: "route" },
    { label: "Live Status", icon: "activity" },
  ] satisfies AppFeatureChip[],
  rightFeatures: [
    { label: "Wallet & UPI", icon: "wallet" },
    { label: "Charge History", icon: "history" },
    { label: "Member Offers", icon: "tag" },
    { label: "24/7 Support", icon: "headphones" },
  ] satisfies AppFeatureChip[],
} as const;

export const PASS_BANNER_DATA = {
  badge: "BATTERCHARGE PASS",
  title: "No convenience fees and a discount on every unit (kWh)",
  description:
    "Get early access to slots, lower prices for members and one bill for all your company’s EVs at 5,000+ partner stations.",
  primaryCta: "See the Pass",
  secondaryCta: "Partner With Us",
} as const;

export const DOWNLOAD_CTA_DATA = {
  title: "Ready to charge?",
  subtitle:
    "Download BatterCharge on your iPhone or Android phone. Charge across India with one app and one wallet.",
  qrTitle: "Scan to download",
  qrSubtitle: "Point your phone camera at the code to get the app.",
} as const;
