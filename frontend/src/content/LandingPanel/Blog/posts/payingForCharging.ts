import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const PAYING_FOR_CHARGING_POST: BlogPost = {
  slug: "paying-for-public-charging",
  category: "On the road",
  title: "What you’re paying for at a public charger",
  summary: "How per-kWh pricing works, which extras to look out for and how to estimate a session before you plug in.",
  date: "2026-12-14",
  image: ASSETS.images.aboutCharging,
  imageAlt: "A white electric SUV charging under a solar canopy in the hills",
  intro: [
    "Fuel prices are posted on a big board by the road. Charging prices can be harder to spot, and two stations on the same street may charge different rates.",
    "The bill is easier to follow once you know what goes into it.",
  ],
  sections: [
    {
      id: "kw-and-kwh",
      title: "kW and kWh aren’t the same",
      blocks: [
        {
          kind: "text",
          text: "Kilowatts (kW) tell you how fast energy moves. Kilowatt-hours (kWh) tell you how much energy you’ve taken. Think of a tap. The first is how quickly the water flows, and the second is how full the bucket gets.",
        },
        {
          kind: "text",
          text: "You’ll often hear a kWh called a unit, just like on your electricity bill at home. Most public chargers bill by the unit, so a faster charger doesn’t use more energy to add the same charge. It may still have a higher price per unit.",
        },
      ],
    },
    {
      id: "estimate-a-session",
      title: "Estimate a session",
      blocks: [
        { kind: "text", text: "You can work out a rough cost with one multiplication:" },
        {
          kind: "list",
          ordered: true,
          items: [
            "Find your battery size in kWh. Let’s use 40 kWh.",
            "Decide how much charge to add. Going from 20% to 80% is 60% of the battery, or 24 kWh.",
            "Multiply by the station’s price. At ₹18 per kWh, that’s ₹432 before any tax or fees.",
          ],
        },
        {
          kind: "note",
          text: "These numbers are only an example. Prices vary by station, and a little energy is lost as heat while charging, so the amount billed can be slightly more than the amount your battery gains.",
        },
      ],
    },
    {
      id: "why-prices-differ",
      title: "Why prices differ",
      blocks: [
        {
          kind: "text",
          text: "Electricity is only part of what a station pays for. Fast chargers cost more to buy and need a larger power connection. Rent, maintenance and local electricity tariffs all differ from place to place. That’s why a slow AC charger at an office may be cheaper than a fast DC charger beside a highway.",
        },
        { kind: "text", text: "A few extras can also change the total:" },
        {
          kind: "list",
          items: [
            "GST. Check whether the price shown includes it.",
            "Parking or entry fees at malls, hotels and airports.",
            "Idle fees at stations that charge you for staying plugged in after the session ends.",
            "Time-of-day pricing, where the rate changes between busy and quiet hours.",
          ],
        },
      ],
    },
    {
      id: "ways-to-pay",
      title: "Ways to pay",
      blocks: [
        {
          kind: "text",
          text: "Many charging networks have their own app and their own wallet. If you use several networks, you can end up with small balances scattered across all of them.",
        },
        {
          kind: "text",
          text: "BatterCharge uses one wallet instead. Add money by UPI, card or net banking, then pay at any partner station. You’ll see the price per kWh before you confirm a booking, and your GST receipts stay together in one place. The app is free for drivers.",
        },
      ],
    },
    {
      id: "spend-less",
      title: "Simple ways to spend less",
      blocks: [
        {
          kind: "list",
          items: [
            "Use slower AC charging when you’re parked for a while anyway.",
            "Save fast charging for the days you need it.",
            "Compare nearby stations before you commit to one.",
            "Move your car when it’s done, especially where idle fees apply.",
          ],
        },
        {
          kind: "text",
          text: "It also helps to look back now and then. Your monthly energy use and charging costs in BatterCharge can show you which stops cost the most.",
        },
      ],
    },
  ],
  cta: {
    title: "Compare before you charge",
    text: "Check prices per kWh at stations near you.",
    button: "Find nearby chargers",
    href: LANDING_ROUTES.findNearby,
  },
};
