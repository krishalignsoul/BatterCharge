import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const FIRST_PUBLIC_CHARGE_POST: BlogPost = {
  slug: "your-first-public-charge",
  category: "On the road",
  title: "Your first public charge, step by step",
  summary: "What to check before you leave, what to do at the charger and what to do if charging doesn’t start.",
  date: "2026-12-22",
  image: ASSETS.images.aboutChargingBreak,
  imageAlt: "A driver enjoying coffee overlooking the hills while her electric SUV charges",
  imagePosition: "object-[center_30%]",
  intro: [
    "The first time you use a public charger, everything is new. The cable is new, the screen is new and another driver may be waiting behind you.",
    "Don’t worry, it gets easy fast. You do most of the work before you arrive. At the charger, there are only a few steps.",
  ],
  sections: [
    {
      id: "before-you-leave",
      title: "Before you leave",
      blocks: [
        {
          kind: "text",
          text: "First, find out which plug your car uses. Look in the owner’s manual or behind the charging flap. Most electric cars sold in India use Type 2 for slow (AC) charging and CCS2 for fast (DC) charging, but check yours to be sure.",
        },
        { kind: "text", text: "Then check five things about the station:" },
        {
          kind: "list",
          items: [
            "It has a plug that fits your car.",
            "It can charge your car in the time you have.",
            "A charger is available now, or you can book a slot.",
            "It will be open and you can get in. Some chargers are inside malls, hotels or offices that close at night.",
            "You know the price per unit (kWh), and if you have to pay for parking.",
          ],
        },
        {
          kind: "text",
          text: "In BatterCharge, you can add your EV to see chargers that fit it. Then compare prices and speeds. To be sure of your place, book a time before you leave.",
        },
      ],
    },
    {
      id: "at-the-charger",
      title: "At the charger",
      blocks: [
        {
          kind: "text",
          text: "Park so that the cable reaches your car easily. Cables on fast chargers are heavy and quite short, so you may need to park in reverse.",
        },
        {
          kind: "list",
          ordered: true,
          items: [
            "Switch off the car or put it in park.",
            "Look at the cable and plug. If anything is cracked, burnt or loose, use another charger.",
            "Push the plug in firmly until it clicks.",
            "Scan the QR code at the station, or follow the steps on its screen, to start charging.",
            "Wait until the car or the charger shows that charging has started. Then you can walk away.",
          ],
        },
        {
          kind: "note",
          text: "Charging may take a few moments to start. This is normal. The car and the charger do safety checks first.",
        },
      ],
    },
    {
      id: "if-it-does-not-start",
      title: "If it doesn’t start",
      blocks: [
        {
          kind: "text",
          text: "The problem is often simple. Unplug, wait a moment and push the plug in again, because it may be loose. Check that your car isn’t set to charge at a later time. If another plug or charger is available, try that one.",
        },
        {
          kind: "text",
          text: "Still not working? Call the help number on the charger and tell them the charger ID printed on it. If you booked with BatterCharge and the charger goes offline before your slot, we will tell you, show you the nearest available fast charger and refund your booking.",
        },
      ],
    },
    {
      id: "when-to-unplug",
      title: "When to unplug",
      blocks: [
        {
          kind: "text",
          text: "On a fast (DC) charger, you usually don’t need to wait for 100%. Charging gets slower as the battery fills, and the last part can take a long time. Around 80% is a good time to stop, unless you need more to reach your next stop.",
        },
        {
          kind: "text",
          text: "Stop charging before you pull the plug out. The car locks the plug while it charges. If the plug won’t come out, check that charging has stopped and the car is unlocked. Then put the cable back in its holder and move your car, so the next driver can charge.",
        },
      ],
    },
  ],
  cta: {
    title: "Ready to try it?",
    text: "Search your city or area to see chargers near you.",
    button: "Find chargers near you",
    href: LANDING_ROUTES.findNearby,
  },
};
