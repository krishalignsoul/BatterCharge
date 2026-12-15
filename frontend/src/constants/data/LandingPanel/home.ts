import type {
  AppFeatureChip,
  FaqItem,
  FeatureStep,
  FooterColumn,
  NavItem,
  ReviewItem,
  StatItem,
} from "./landing.types";
import { LANDING_ROUTES } from "@/constants/routes";

export const BRAND = {
  name: "BatterCharge",
  tagline: "One app for every EV charger",
  copyright: "© 2026 BATTERCHARGE. ALL RIGHTS RESERVED.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "How It Works", href: LANDING_ROUTES.HOW_IT_WORKS },
  { label: "FAQ", href: LANDING_ROUTES.FAQ },
  { label: "Find Near By", href: LANDING_ROUTES.FIND_NEAR_BY },
  { label: "Contact Us", href: LANDING_ROUTES.CONTACT_US },
  { label: "About Us", href: LANDING_ROUTES.ABOUT_US },
];

export const HERO_DATA = {
  titleLine1: "Power every journey across India",
  subtitle:
    "One connected network for finding, charging and paying — plus the software and hardware to run your own charging business.",
  appStoreLabel: "App Store",
  playStoreLabel: "Google Play",
} as const;

export const HERO_DATA_BACKUP = {
  titleLine1: "Power every journey across India",
  subtitle:
    "One connected network for finding, charging and paying — plus the software and hardware to run your own charging business.",
  primaryCtaLabel: "Download the app",
  secondaryCtaLabel: "Talk to an expert",
  arrivalCallout: "Fast, seamless charging at every stop",
  videoSrc: "/videos/hero-ev-highway.mp4",
  appStoreLabel: "App Store",
  playStoreLabel: "Google Play",
} as const;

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

export const STEPS_DATA = {
  title: "How It Works",
  subtitle:
    "From finding an available charger to paying from one unified wallet.",
  steps: [
    {
      step: "01",
      title: "Find any nearby charger.",
      description:
        "Open BatterCharge to see real-time port availability, connector types, and per-kWh pricing across every major charging network in one map.",
    },
    {
      step: "02",
      title: "Reserve your gun & slot.",
      description:
        "Pick the exact charging gun and duration you need — 30 min, 1 hr, or custom — and lock in your slot before you even reach the station.",
    },
    {
      step: "03",
      title: "Plug in and track live.",
      description:
        "Scan the station QR or tap Start Charge, watch real-time kW speed and battery percentage, and settle automatically from one EV wallet.",
    },
  ] satisfies FeatureStep[],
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

export const REVIEWS_DATA = {
  title: "Loved by EV Drivers",
  badgeText: "4.8 ★ average rating from 10,000+ EV drivers",
  items: [
    {
      quote:
        "Booked a 60 kW gun on my way to Bharuch and plugged in with zero waiting. Replacing five separate apps with BatterCharge is a huge relief.",
      name: "Aarav Patel",
      initials: "AP",
      vehicleAndCity: "Nexon EV Owner • Surat",
    },
    {
      quote:
        "The live port status is actually accurate. I can check whether a CCS2 bay is free before turning off the highway and pay in one tap via UPI.",
      name: "Meera Shah",
      initials: "MS",
      vehicleAndCity: "MG ZS EV Owner • Ahmedabad",
    },
    {
      quote:
        "Super clean interface and instant wallet top-ups. My daily city top-ups take seconds from scan to start without typing OTPs everywhere.",
      name: "Rohan Deshmukh",
      initials: "RD",
      vehicleAndCity: "Tiago EV Owner • Mumbai",
    },
    {
      quote:
        "Highway trip planning between Pune and Nashik became effortless. Knowing my exact charging slot is reserved saves at least 30 minutes per stop.",
      name: "Kunal Kulkarni",
      initials: "KK",
      vehicleAndCity: "XUV400 Owner • Pune",
    },
    {
      quote:
        "Love seeing real-time kW speed and battery percentage right on my phone while grabbing a coffee. GST receipts are also neatly organized.",
      name: "Ananya Nair",
      initials: "AN",
      vehicleAndCity: "BYD Atto 3 Owner • Bengaluru",
    },
    {
      quote:
        "Even late at night, finding a working fast charger on the expressway is reliable. BatterCharge Pass discounts add up quickly every month.",
      name: "Devansh Joshi",
      initials: "DJ",
      vehicleAndCity: "Punch EV Owner • Vadodara",
    },
  ] satisfies ReviewItem[],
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

export const PARTNER_HEADER = {
  line1: "The whole country is",
  accent: "already",
  line2End: "EV-ready.",
  subtitle: "Every one of these charging networks, brought together in one app.",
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
        { label: "How It Works", href: LANDING_ROUTES.HOW_IT_WORKS },
        { label: "Features", href: LANDING_ROUTES.FEATURES },
        { label: "Reviews", href: LANDING_ROUTES.REVIEWS },
      ],
    },
    {
      title: "COMPANY",
      links: [
        { label: "About", href: LANDING_ROUTES.ABOUT_US },
        { label: "BatterCharge Pass", href: "#pass" },
        { label: "Download App", href: LANDING_ROUTES.DOWNLOAD },
      ],
    },
    {
      title: "SUPPORT",
      links: [
        { label: "Help Center", href: LANDING_ROUTES.FAQ },
        { label: "Contact Us", href: LANDING_ROUTES.CONTACT_US },
        { label: "Privacy Policy", href: "#cta" },
        { label: "Terms of Service", href: "#cta" },
      ],
    },
  ] satisfies FooterColumn[],
} as const;
