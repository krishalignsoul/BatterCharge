export const howItWorks = {
  heading: "How It",
  highlight: "Works",
  subtitle:
    "From finding an available charger to paying from one unified wallet.",
  steps: [
    {
      step: "01",
      badge: "LOCATE",
      cardBg: "bg-mint",
      highlight: "5,000+ live chargers across 100+ cities in one map",
      title: "Find any nearby charger.",
      description:
        "Open BatterCharge to see real-time port availability, connector types, and per-kWh pricing across every major charging network in one map.",
    },
    {
      step: "02",
      badge: "RESERVE",
      cardBg: "bg-lime-wash",
      highlight: "Lock your exact CCS2 gun & slot before you arrive",
      title: "Reserve your gun & slot.",
      description:
        "Pick the exact charging gun and duration you need — 30 min, 1 hr, or custom — and lock in your slot before you even reach the station.",
    },
    {
      step: "03",
      badge: "CHARGE",
      cardBg: "bg-mist",
      highlight: "Real-time kW telemetry & 1-tap UPI/wallet settlement",
      title: "Plug in and track live.",
      description:
        "Scan the station QR or tap Start Charge, watch real-time kW speed and battery percentage, and settle automatically from one EV wallet.",
    },
  ],
} as const;
