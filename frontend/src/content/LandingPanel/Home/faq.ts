import type { FaqItem } from "@/lib/landing.types";

export const faq = {
  badge: "FAQ",
  headingDark: "Common",
  headingAccent: "Questions",
  subtitle:
    "Simple answers about finding, booking and paying for EV charging with BatterCharge.",
  items: [
    {
      question: "Which charging networks can I use with BatterCharge?",
      answer:
        "You can use 40+ major charging networks across India in one app. They include Tata.ev, Statiq, ChargeZone, Jio-bp Pulse, Ather Grid and Shell Recharge.",
    },
    {
      question: "Can I book a charger for the time I want?",
      answer:
        "Yes. Choose a station, then choose a charger with a plug that fits your EV (CCS2, Type 2 or CHAdeMO). Pick an available start time and book it for 30 minutes, 1 hour or a time you set.",
    },
    {
      question: "How do I pay for charging?",
      answer:
        "Add money to your BatterCharge wallet with UPI, a debit or credit card, or net banking. When you charge at a partner station, the cost is paid from your wallet automatically. All your GST receipts stay in one place.",
    },
    {
      question: "What if my charger stops working before my slot?",
      answer:
        "We keep checking that chargers are working. If your charger goes offline, we tell you right away, show you the nearest available fast charger and refund your booking automatically.",
    },
    {
      question: "Do I have to pay to use the app?",
      answer:
        "BatterCharge is free to download and use for EV drivers. You always see the price per unit (kWh) before you confirm your booking.",
    },
    {
      question: "How do I cancel or change my booking?",
      answer:
        "Open your active bookings in the app. You can cancel or change a slot up to 15 minutes before it starts, and the money goes back to your wallet right away.",
    },
    {
      question: "Can I use BatterCharge for my company’s vehicles?",
      answer:
        "Yes. If your business runs many EVs, you can manage them all from one dashboard. Set a charging limit for each driver, pay from one shared wallet and get one GST invoice each month.",
    },
  ] satisfies FaqItem[],
} as const;
