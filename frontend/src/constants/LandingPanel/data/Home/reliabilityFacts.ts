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
      lead: "6+",
      italicSuffix: "networks",
      description:
        "unified in one app — reserve guns and pay seamlessly across Tata.ev, Statiq, Jio-bp, Ather, Shell, and ChargeZone.",
    },
    {
      lead: "1M+",
      description:
        "kWh delivered across personal and fleet EVs — complete with live kW telemetry, unified wallet pay, and instant GST invoices.",
    },
    {
      lead: "30",
      italicSuffix: "seconds",
      description:
        "from plugging in to live charging — reserve your exact gun ahead of arrival or scan the station QR to start immediately.",
    },
  ] satisfies ReliabilityFactItem[],
} as const;
