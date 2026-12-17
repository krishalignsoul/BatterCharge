import type { Stat } from "@/components/common/StatsBand";

export interface ReliabilityFactItem {
  lead: string;
  italicSuffix?: string;
  description: string;
}

export const RELIABILITY_FACTS_DATA = {
  eyebrow: "BATTERCHARGE FACTS",
  titleAccent: "Reliability",
  titleRest: ", backed by numbers",
  subtitle:
    "India-wide in use — ensuring seamless charging, live port accuracy, and one unified wallet built for scale.",
  stats: [
    {
      label: "Charging Stations",
      value: 5000,
      suffix: "+",
      detail:
        "charging stations across highways and cities rely on BatterCharge — giving EV drivers live port status every day.",
      context: "Verified live OCPP telemetry updated every 15 seconds across India.",
      visual: {
        kind: "trend",
        values: [850, 1450, 2240, 3180, 4150, 5000],
      },
    },
    {
      label: "National Coverage",
      value: 100,
      suffix: "+ cities",
      detail:
        "connected across India — so your daily commutes and long highway drives run smoothly without juggling apps.",
      context: "Spanning metro hubs, IT corridors, and intercity expressways.",
      visual: {
        kind: "map",
        points: [
          [72.83, 21.17],
          [72.57, 23.02],
          [72.88, 19.07],
          [73.85, 18.52],
          [77.59, 12.97],
          [77.21, 28.61],
          [80.27, 13.08],
          [78.48, 17.38],
        ],
      },
    },
    {
      label: "Port Accuracy",
      value: 99.4,
      decimals: 1,
      suffix: "%",
      detail:
        "live connector accuracy verified in real time — helping you avoid occupied bays, dead ports, and waiting.",
      context: "Live heartbeat checks flag offline chargers before you route there.",
      visual: {
        kind: "uptime",
        days: [
          100, 100, 99.6, 100, 100, 99.8, 100, 100, 99.4, 100,
          100, 100, 99.7, 100, 100, 100, 99.5, 100, 100, 100,
        ],
      },
    },
    {
      label: "Session Start",
      value: 30,
      suffix: " seconds",
      detail:
        "from plugging in to live charging — reserve your exact gun ahead of arrival or scan the station QR to start immediately.",
      context: "Fast handshake over QR scan or pre-booked CCS2 slot.",
      visual: {
        kind: "distribution",
        bins: [4, 16, 36, 52, 38, 22, 11, 5, 3, 2],
        max: 60,
        marker: 30,
      },
    },
  ] satisfies Stat[],
  facts: [
    {
      lead: "5,000+",
      description:
        "charging stations across highways and cities rely on BatterCharge — giving EV drivers live port status and reliable sessions every day.",
    },
    {
      lead: "100+",
      italicSuffix: "cities",
      description:
        "connected across India — so your daily commutes and long highway drives run smoothly without juggling multiple apps.",
    },
    {
      lead: "99.4%",
      description:
        "live connector accuracy verified in real time — helping you avoid occupied bays, dead ports, and unexpected waiting.",
    },
    {
      lead: "30",
      italicSuffix: "seconds",
      description:
        "from plugging in to live charging — reserve your exact gun ahead of arrival or scan the station QR to start immediately.",
    },
  ] satisfies ReliabilityFactItem[],
} as const;
