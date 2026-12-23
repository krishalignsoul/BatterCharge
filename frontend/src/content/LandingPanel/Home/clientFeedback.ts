import type { ReviewItem } from "@/lib/landing.types";

export const clientFeedback = {
  rating: "5 out of 5 stars",
  heading: "Loved by",
  highlight: "EV Drivers",
  badgeText: "4.8 ★ average rating from 10,000+ EV drivers",
  items: [
    {
      quote:
        "Booked a 60 kW gun on my way to Bharuch and plugged in with zero waiting. Replacing five separate apps with BatterCharge is a huge relief.",
      name: "Gaurang Jain",
      initials: "GJ",
      vehicleAndCity: "Nexon EV Owner • Surat",
    },
    {
      quote:
        "The live port status is actually accurate. I can check whether a CCS2 bay is free before turning off the highway and pay in one tap via UPI.",
      name: "Manav Shah",
      initials: "MS",
      vehicleAndCity: "MG ZS EV Owner • Ahmedabad",
    },
    {
      quote:
        "Super clean interface and instant wallet top-ups. My daily city top-ups take seconds from scan to start without typing OTPs everywhere.",
      name: "Krish Lad",
      initials: "KL",
      vehicleAndCity: "Tiago EV Owner • Mumbai",
    },
    {
      quote:
        "Highway trip planning between Pune and Nashik became effortless. Knowing my exact charging slot is reserved saves at least 30 minutes per stop.",
      name: "Raj Vavaliya",
      initials: "RV",
      vehicleAndCity: "XUV400 Owner • Pune",
    },
    {
      quote:
        "Love seeing real-time kW speed and battery percentage right on my phone while grabbing a coffee. GST receipts are also neatly organized.",
      name: "Pujan Desai",
      initials: "PD",
      vehicleAndCity: "BYD Atto 3 Owner • Bengaluru",
    },
    {
      quote:
        "Even late at night, finding a working fast charger on the expressway is reliable. BatterCharge Pass discounts add up quickly every month.",
      name: "Yashil Patel",
      initials: "YP",
      vehicleAndCity: "Punch EV Owner • Vadodara",
    },
  ] satisfies ReviewItem[],
} as const;
