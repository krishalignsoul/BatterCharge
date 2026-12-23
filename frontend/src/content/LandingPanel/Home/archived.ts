import type { AppFeatureChip, StatItem } from "@/lib/landing.types";

// Supporting copy for the home page facts and download sections.
export const IMPACT_DATA = {
  headline: "Faster charging for every EV driver",
  subtitle:
    "One unified EV charging platform built to eliminate app clutter, dead chargers, and highway range anxiety across India.",
  stats: [
    { value: "5,000+", label: "Charging Stations" },
    { value: "100+", label: "Cities Covered" },
    { value: "1M+", label: "kWh Delivered" },
  ] satisfies StatItem[],
} as const;

export const APP_FEATURES_DATA = {
  title: "What's waiting for you on BatterCharge?",
  subtitle:
    "Every tool EV drivers need for daily commutes and intercity highway trips — built into one clean app.",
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
  title: "Zero convenience fees & flat discounts on every kWh",
  description:
    "Unlock priority slot reservations, member-only per-kWh rates, and unified fleet billing across 5,000+ partner stations.",
  primaryCta: "Explore Pass",
  secondaryCta: "Partner With Us",
} as const;

export const DOWNLOAD_CTA_DATA = {
  title: "Ready to power up your drive?",
  subtitle:
    "Download BatterCharge on iOS or Android and start charging across India with one app and one wallet.",
  qrTitle: "Scan to Download",
  qrSubtitle: "Point your phone camera to install BatterCharge.",
} as const;
