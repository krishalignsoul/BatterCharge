import type {
  FaqItem,
  FeatureStep,
  FooterColumn,
  NavItem,
  StatItem,
} from "./landing.types";
import { LANDING_ROUTES } from "@/constants/routes";

export const BRAND = {
  name: "BatterCharge",
  tagline: "One app for every EV charger",
  copyright: "© 2026 BATTERCHARGE. ALL RIGHTS RESERVED.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Features", href: LANDING_ROUTES.FEATURES },
  { label: "Network", href: LANDING_ROUTES.NETWORK, badge: "New" },
  { label: "Map", href: LANDING_ROUTES.NETWORK },
  { label: "About", href: LANDING_ROUTES.HOW_IT_WORKS },
];

export const HERO_DATA = {
  titleLine1: "Still charging one car with",
  titleAccent: "6 different apps?",
  subtitle: "Every new charger shouldn't need another app.",
  appStoreLabel: "App Store",
  playStoreLabel: "Google Play",
} as const;

export const SHOWCASE_DATA = {
  headingDark: "All Your EV Charging,",
  headingAccent: "Simplified and Connected.",
  subtitle:
    "Find an available charger, plan a trip and pay directly by UPI across networks, anywhere in India.",
  liveStats: [
    { value: "40+", label: "Networks Connected" },
    { value: "25,000+", label: "Charging Stations" },
    { value: "1,200+", label: "Cities live" },
  ],
  upi: {
    label: "UPI",
    title: "Add New UPI ID",
    handle: "driver@okaxis, +2",
  },
} as const;

export const PARTNER_HEADER = {
  line1: "The whole country is",
  accent: "already",
  line2End: "EV-ready.",
  subtitle: "Every one of these charging networks, brought together in one app.",
} as const;

export const PARTNER_NETWORKS = [
  "Tata Power EZ",
  "Jio-bp Pulse",
  "Statiq",
  "ChargeZone",
  "Zeon Charging",
  "Ather Grid",
  "Glida",
  "Bolt.Earth",
  "Volttic",
  "Shell Recharge",
] as const;

export const PHONE_SHOWCASE_DATA = {
  badge: "Smart QR Charger Scan",
  titleLine1: "Scan Any Charger",
  titleLine2: "Start Charging",
  titleLine3Prefix: "In",
  titleAccent: "3 Seconds.",
  description:
    "BatterCharge connects every major EV charging network into one fast mobile experience. Scan any station QR, monitor live kW output, and pay automatically.",
  fleetLink: "Managing an EV Fleet? Access Fleet Pro Web →",
  trustBadges: [
    "UPI & Card Secure",
    "3-Second Start",
    "50K+ EV Drivers",
    "4.9★ Rating",
  ],
  stations: [
    {
      name: "Metro EV SuperHub",
      network: "ChargeZone • Bay 04",
      connector: "CCS2 • 240 kW",
      tariff: "₹18.00 / kWh",
      eta: "18 mins to 80%",
      detectTime: "1.8s",
    },
    {
      name: "Expressway Fast Plaza",
      network: "Tata Power EZ • Bay 02",
      connector: "CCS2 • 120 kW",
      tariff: "₹16.50 / kWh",
      eta: "26 mins to 80%",
      detectTime: "1.4s",
    },
  ],
} as const;

export const MISSION_DATA = {
  sectionTag: "WHY BATTERCHARGE",
  highlightedText:
    "BatterCharge brings every EV charging network into one unified experience.",
  mutedText:
    "No more juggling wallets, QR logins, or dead links at highway stations.",
  stats: [
    { value: "1 App", label: "For all major charging networks" },
    { value: "10,000+", label: "Live AC & DC fast chargers" },
    { value: "1 Wallet", label: "Single UPI & card balance" },
  ] satisfies StatItem[],
} as const;

export const BENTO_DATA = {
  sectionTag: "UNIFIED EXPERIENCE",
  headingDark: "Everything you need",
  headingMuted: "to charge anywhere.",
  cards: [
    {
      badge: "DISCOVER",
      title: "Live Charger Map",
      description:
        "See real-time port availability, connector types, and pricing before you arrive.",
    },
    {
      badge: "PAYMENTS",
      title: "One Unified Wallet",
      description:
        "Top up once and pay seamlessly across partner networks without multiple KYC checks.",
    },
    {
      badge: "RELIABILITY",
      title: "Instant Session Tracking",
      description:
        "Monitor kWh delivered, charging speed, and digital receipts in one clean history.",
    },
  ],
} as const;

export const STEPS_DATA = {
  badge: "HOW IT WORKS",
  heading: "HOW IT WORKS",
  description:
    "From finding an available charger to paying from one unified wallet.",
  steps: [
    {
      step: "01",
      tag: "01 FIND",
      title: "Find any nearby charger.",
      description:
        "Open BatterCharge to see real-time port availability, connector types, and per-kWh pricing across every major charging network in one map.",
      youGet:
        "live availability across 40+ charging networks without switching apps.",
    },
    {
      step: "02",
      tag: "02 RESERVE",
      title: "Reserve your gun & slot.",
      description:
        "Pick the exact charging gun and duration you need — 30 min, 1 hr, or custom — and lock in your slot before you even reach the station.",
      youGet:
        "a guaranteed charging bay waiting for you. No queues, no surprises.",
    },
    {
      step: "03",
      tag: "03 CHARGE",
      title: "Plug in and track live.",
      description:
        "Scan the station QR or tap Start Charge, watch real-time kW speed and battery percentage, and settle automatically from one EV wallet.",
      youGet:
        "seamless UPI & wallet payments with unified GST receipts in one place.",
    },
  ] satisfies FeatureStep[],
} as const;

export const FAQ_DATA = {
  badge: "FAQ",
  headingDark: "Frequently Asked",
  headingAccent: "Questions",
  subtitle:
    "Everything you need to know about finding, reserving, and paying for EV charging with BatterCharge.",
  items: [
    {
      question: "Which EV charging networks work with BatterCharge?",
      answer:
        "BatterCharge connects 40+ major charging networks across India — including Tata.ev, Statiq, ChargeZone, Jio-bp Pulse, Ather Grid, and Shell Recharge — so you never have to juggle multiple apps.",
    },
    {
      question: "Can I reserve a specific charging gun for a chosen time?",
      answer:
        "Yes. Pick your station, choose the exact gun (CCS2, Type 2, or CHAdeMO), and book a 30-minute, 1-hour, or custom slot before you arrive.",
    },
    {
      question: "How do payments and the unified wallet work?",
      answer:
        "Add money once via UPI, credit/debit card, or net banking and pay automatically at any partner station with consolidated GST receipts.",
    },
    {
      question: "What happens if a charger goes offline before my slot?",
      answer:
        "BatterCharge monitors live charger health in real time. If a gun goes offline, we notify you immediately, suggest the nearest available fast charger, and refund your booking automatically.",
    },
    {
      question: "Is there any extra fee for using BatterCharge?",
      answer:
        "Downloading and using BatterCharge is free for EV drivers, with transparent per-kWh pricing shown upfront before you confirm your booking.",
    },
    {
      question: "How do I cancel or reschedule a booked charging slot?",
      answer:
        "You can cancel or reschedule any upcoming slot directly from your active bookings tab up to 15 minutes before the start time for an instant wallet refund.",
    },
    {
      question: "Can I use BatterCharge for commercial EV fleets?",
      answer:
        "Yes. Fleet operators get a centralized dashboard with driver-level charging limits, shared wallet billing, and monthly consolidated GST invoices.",
    },
  ] satisfies FaqItem[],
} as const;

export const FOOTER_DATA = {
  ctaHeading: "Ready to replace 6 charging apps with one?",
  ctaSubtext: "Join the BatterCharge early access list for drivers and fleets.",
  inputPlaceholder: "Enter your email",
  ctaButton: "Get Early Access",
  columns: [
    {
      title: "PRODUCT",
      links: [
        { label: "Driver App", href: LANDING_ROUTES.HOME },
        { label: "Charger Map", href: LANDING_ROUTES.NETWORK },
        { label: "For Businesses", href: LANDING_ROUTES.FEATURES },
      ],
    },
    {
      title: "COMPANY",
      links: [
        { label: "About", href: LANDING_ROUTES.HOW_IT_WORKS },
        { label: "Partners", href: "#mission" },
        { label: "Contact Us", href: "#cta" },
      ],
    },
    {
      title: "SUPPORT",
      links: [
        { label: "Help Center", href: LANDING_ROUTES.HOW_IT_WORKS },
        { label: "Privacy Policy", href: "#cta" },
        { label: "Terms of Service", href: "#cta" },
      ],
    },
  ] satisfies FooterColumn[],
} as const;
