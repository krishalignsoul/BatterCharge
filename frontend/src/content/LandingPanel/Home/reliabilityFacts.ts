import type { Stat } from "@/components/StatsBand/StatsBand";

export const reliabilityFacts = {
  eyebrow: "BATTERCHARGE FACTS",
  titleAccent: "Charging",
  titleRest: " you can trust",
  subtitle:
    "Drivers across India use BatterCharge to find available chargers and pay from one wallet.",
  stats: [
    {
      label: "Charging stations",
      value: 5000,
      suffix: "+",
      detail:
        "charging stations in cities and on highways use BatterCharge, so you can see which chargers are available.",
      context: "We update the status of chargers across India every 15 seconds.",
      visual: {
        kind: "trend",
        values: [850, 1450, 2240, 3180, 4150, 5000],
      },
    },
    {
      label: "Across India",
      value: 100,
      suffix: "+ cities",
      detail:
        "in India are connected, so one app works for your daily trips and your long highway drives.",
      context: "From big cities and office areas to the highways between them.",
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
      label: "Correct charger status",
      value: 99.4,
      decimals: 1,
      suffix: "%",
      detail:
        "BatterCharge shows which chargers are available right now, so you can avoid ones that are busy or offline.",
      context: "We check each charger’s connection and mark the offline ones before you plan your trip.",
      visual: {
        kind: "uptime",
        days: [
          100, 100, 99.6, 100, 100, 99.8, 100, 100, 99.4, 100,
          100, 100, 99.7, 100, 100, 100, 99.5, 100, 100, 100,
        ],
      },
    },
    {
      label: "Quick start",
      value: 30,
      suffix: " seconds",
      detail:
        "from plugging in to charging. Book before you arrive, or scan the QR code at the station to start right away.",
      context: "Start with a QR code or a slot you booked earlier.",
      visual: {
        kind: "distribution",
        bins: [4, 16, 36, 52, 38, 22, 11, 5, 3, 2],
        max: 60,
        marker: 30,
      },
    },
  ] satisfies Stat[],
} as const;
