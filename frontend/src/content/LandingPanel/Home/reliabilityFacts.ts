import type { Stat } from "@/components/StatsBand/StatsBand";

export const reliabilityFacts = {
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
        "BatterCharge shows which ports are available in real time so you can avoid busy or offline chargers.",
      context: "BatterCharge checks each charger’s connection and flags offline chargers before you plan your route.",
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
} as const;
