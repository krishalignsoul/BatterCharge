export const howItWorks = {
  heading: "How It",
  highlight: "Works",
  subtitle:
    "Find a charger, book your time and pay, all in one app.",
  steps: [
    {
      step: "01",
      badge: "FIND",
      cardBg: "bg-mint",
      highlight: "5,000+ chargers in 100+ cities, all on one map",
      title: "Find a charger near you.",
      description:
        "Open BatterCharge to see chargers from every major network on one map. Check which ones are available, which plug they have and the price per unit (kWh).",
    },
    {
      step: "02",
      badge: "BOOK",
      cardBg: "bg-lime-wash",
      highlight: "Book the right plug and time before you arrive",
      title: "Book your charger and time.",
      description:
        "Choose your charger and how long you need it: 30 minutes, 1 hour or a time you set. Your slot is booked before you reach the station.",
    },
    {
      step: "03",
      badge: "CHARGE",
      cardBg: "bg-mist",
      highlight: "See live charging speed and pay in one tap with UPI or wallet",
      title: "Plug in and watch it charge.",
      description:
        "Scan the QR code at the station or tap Start Charge. See the charging speed and battery level on your phone. The cost is paid from your wallet automatically.",
    },
  ],
} as const;
