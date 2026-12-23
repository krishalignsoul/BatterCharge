import type { FaqItem } from "@/lib/landing.types";

export const faq = {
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
      question: "Can I reserve a specific charging port for a time that suits me?",
      answer:
        "Yes. Choose a station and select a port with a connector that fits your EV (CCS2, Type 2, or CHAdeMO). Pick an available start time, then book for 30 minutes, 1 hour, or a custom duration.",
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
