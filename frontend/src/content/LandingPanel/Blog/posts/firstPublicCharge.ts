import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const FIRST_PUBLIC_CHARGE_POST: BlogPost = {
  slug: "your-first-public-charge",
  category: "On the road",
  title: "Your first public charge, step by step",
  summary: "What to check before you leave, what to do at the charger and how to fix the most common hiccups.",
  date: "2026-12-22",
  image: ASSETS.images.aboutChargingBreak,
  imageAlt: "A driver enjoying coffee overlooking the hills while her electric SUV charges",
  imagePosition: "object-[center_30%]",
  intro: [
    "The first time you use a public charger, everything is new at once. There’s an unfamiliar cable, a screen with its own instructions and sometimes another driver waiting behind you.",
    "It gets easier quickly. Most of the work happens before you arrive, and the session itself comes down to a few steps.",
  ],
  sections: [
    {
      id: "before-you-leave",
      title: "Before you leave",
      blocks: [
        {
          kind: "text",
          text: "Start with your car. Look in the owner’s manual or inside the charging flap to find out which connectors it takes. Most electric cars sold in India use Type 2 for AC charging and CCS2 for DC fast charging, but it’s worth checking yours.",
        },
        { kind: "text", text: "Then check the station. You’re looking for five things:" },
        {
          kind: "list",
          items: [
            "A connector that fits your car.",
            "A charging speed that suits the time you have.",
            "A port that’s available now, or a slot you can book.",
            "Opening hours and access. Some chargers sit inside malls, hotels or offices that close at night.",
            "The price per kWh, and whether parking costs extra.",
          ],
        },
        {
          kind: "text",
          text: "In BatterCharge, you can add your EV to see chargers that match its plug, then compare prices and speeds. If you’d rather not leave it to chance, choose a connector and book a time before you set out.",
        },
      ],
    },
    {
      id: "at-the-charger",
      title: "At the charger",
      blocks: [
        {
          kind: "text",
          text: "Park so the cable reaches your charging port without stretching. Cables on fast chargers are heavy and fairly short, so you may need to reverse in.",
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "Switch the car off or put it in park.",
            "Look over the cable and connector. If anything is cracked, burnt or loose, use a different charger.",
            "Push the connector in firmly until it clicks.",
            "Start the session by scanning the station’s QR code or following the steps on its screen.",
            "Wait until the car or the charger confirms that charging has begun before you walk away.",
          ],
        },
        {
          kind: "note",
          text: "Give it a few moments. The car and the charger run safety checks with each other before any power flows, so a short pause after plugging in is normal.",
        },
      ],
    },
    {
      id: "if-it-does-not-start",
      title: "If it doesn’t start",
      blocks: [
        {
          kind: "text",
          text: "A failed start usually has a simple cause. Unplug, wait a moment and push the connector in again, since a loose fit is easy to miss. Check that the car isn’t set to charge later on a timer. If there’s a second connector or another charger free, try that one.",
        },
        {
          kind: "text",
          text: "Still stuck? Call the support number on the charger and give them the charger ID printed on the front. If you booked through BatterCharge and the charger goes offline before your slot, we’ll tell you, suggest the nearest available fast charger and refund the booking.",
        },
      ],
    },
    {
      id: "when-to-unplug",
      title: "When to unplug",
      blocks: [
        {
          kind: "text",
          text: "On a DC fast charger, you don’t usually need to wait for 100%. Charging slows down as the battery fills, and the last stretch can take a long time. Around 80% is a good point to move on unless you need the extra range to reach your next stop.",
        },
        {
          kind: "text",
          text: "Stop the session before you pull the connector out. The car holds the plug in place while it’s charging, so if it won’t budge, check that the session has ended and the car is unlocked. Put the cable back in its holder and move your car so the next driver can plug in.",
        },
      ],
    },
  ],
  cta: {
    title: "Ready to try it?",
    text: "Search your city or area to compare chargers nearby.",
    button: "Find nearby chargers",
    href: LANDING_ROUTES.findNearby,
  },
};
