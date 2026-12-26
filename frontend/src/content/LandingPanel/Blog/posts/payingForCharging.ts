import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const PAYING_FOR_CHARGING_POST: BlogPost = {
  slug: "paying-for-public-charging",
  category: "On the road",
  title: "What do you pay for at a public charger?",
  summary: "How prices work, which extra costs to check and how to work out your cost before you charge.",
  date: "2026-12-14",
  image: ASSETS.images.aboutCharging,
  imageAlt: "A white electric SUV charging under a solar canopy in the hills",
  intro: [
    "Petrol pumps show their prices on a big board. Charging prices can be harder to find, and two stations on the same street may have different prices.",
    "The bill is easy to understand once you know what is in it.",
  ],
  sections: [
    {
      id: "kw-and-kwh",
      title: "kW and kWh are different",
      blocks: [
        {
          kind: "text",
          text: "kW tells you how fast you are charging. kWh tells you how much energy you have taken. Think of a tap filling a bucket. kW is how fast the water flows. kWh is how much water is in the bucket.",
        },
        {
          kind: "text",
          text: "One kWh is also called one unit, just like on your electricity bill at home. Most public chargers charge you by the unit. A fast charger does not use more units to add the same charge, but each unit may cost more.",
        },
      ],
    },
    {
      id: "estimate-a-session",
      title: "Work out your cost",
      blocks: [
        { kind: "text", text: "You can work out the cost in three steps:" },
        {
          kind: "list",
          ordered: true,
          items: [
            "Find your battery size in kWh. In this example, it is 40 kWh.",
            "Decide how much charge to add. From 20% to 80% is 60% of the battery, which is 24 kWh.",
            "Multiply that by the price. At ₹18 per kWh, 24 kWh costs ₹432, before tax and fees.",
          ],
        },
        {
          kind: "note",
          text: "This is only an example. Each station has its own price. A little energy is also lost as heat, so you may pay for slightly more than your battery gets.",
        },
      ],
    },
    {
      id: "why-prices-differ",
      title: "Why prices are different",
      blocks: [
        {
          kind: "text",
          text: "A station pays for more than electricity. Fast chargers cost more to buy and need a bigger power connection. Rent, repairs and electricity rates are also different in each place. So a slow (AC) charger at an office may be cheaper than a fast (DC) charger on a highway.",
        },
        { kind: "text", text: "These extra costs can also change your bill:" },
        {
          kind: "list",
          items: [
            "GST. Check if the price already includes it.",
            "Parking or entry fees at malls, hotels and airports.",
            "Waiting fees. Some stations charge you if your car stays plugged in after charging ends.",
            "Time of day. At some stations, the price is different in busy and quiet hours.",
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
          text: "Many charging networks have their own app and wallet. If you use many networks, you may have a little money left in each one.",
        },
        {
          kind: "text",
          text: "With BatterCharge, you need only one wallet. Add money with UPI, card or net banking, then pay at any partner station. You see the price per unit (kWh) before you confirm a booking, and all your GST receipts stay in one place. The app is free for drivers.",
        },
      ],
    },
    {
      id: "spend-less",
      title: "Easy ways to spend less",
      blocks: [
        {
          kind: "list",
          items: [
            "Use slow (AC) charging when you are parked for a long time.",
            "Use fast charging only when you need it.",
            "Compare a few stations before you choose one.",
            "Move your car when it is charged, so you don’t pay waiting fees.",
          ],
        },
        {
          kind: "text",
          text: "It also helps to check your past charging. BatterCharge shows how much you charge and spend each month.",
        },
      ],
    },
  ],
  cta: {
    title: "Compare before you charge",
    text: "See the price per unit (kWh) at stations near you.",
    button: "Find chargers near you",
    href: LANDING_ROUTES.findNearby,
  },
};
