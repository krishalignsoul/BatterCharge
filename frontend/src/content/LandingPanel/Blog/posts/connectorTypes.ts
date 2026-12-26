import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const CONNECTOR_TYPES_POST: BlogPost = {
  slug: "ev-connector-types-in-india",
  category: "Charging basics",
  title: "CCS2, Type 2 or CHAdeMO? Know your plug",
  summary: "A simple guide to the plugs at Indian charging stations, and how to know which one fits your EV.",
  date: "2026-12-18",
  image: ASSETS.images.aboutDrivers,
  imageAlt: "A driver plugging a charging cable into a white electric car",
  intro: [
    "Two chargers can stand next to each other, but only one may fit your car. The difference is the plug at the end of the cable. It is also called a connector.",
    "You don’t need to learn every type. Your EV uses only one or two of them, and you can forget the rest.",
  ],
  sections: [
    {
      id: "ac-and-dc",
      title: "Start with AC and DC",
      blocks: [
        {
          kind: "text",
          text: "There are two types of electricity. Your car’s battery stores DC, but the power supply gives AC. So AC must be changed into DC. Where this happens decides how fast you can charge.",
        },
        {
          kind: "text",
          text: "With AC charging, a small part inside the car does this work. It is slow, so it is best for places where you park for hours. With DC charging, the charger does this work. It is much bigger and sends power straight to the battery. That is why fast chargers on highways use DC.",
        },
      ],
    },
    {
      id: "connectors-at-a-glance",
      title: "The three main plugs",
      blocks: [
        {
          kind: "table",
          caption: "Common plugs for electric cars in India",
          columns: ["Plug", "Type", "Where you’ll find it"],
          rows: [
            ["Type 2", "AC", "Homes, offices, hotels and malls"],
            ["CCS2", "DC", "Fast chargers in cities and on highways"],
            ["CHAdeMO", "DC", "Some older fast chargers, or ones with many plugs"],
          ],
        },
        {
          kind: "text",
          text: "Type 2 is a round plug with a flat top. CCS2 has the same shape, with two big pins added below it. So a car with a CCS2 socket can use both plugs. Type 2 fits in the top half, and CCS2 fits in the whole socket.",
        },
        {
          kind: "text",
          text: "CHAdeMO is a different round plug from Japan, used for DC charging. You may still see it at some stations, but most new electric cars in India use CCS2 for fast charging.",
        },
      ],
    },
    {
      id: "older-and-smaller-evs",
      title: "Older cars, scooters and autos",
      blocks: [
        {
          kind: "text",
          text: "Some older electric cars and many company vehicles in India use a different type called Bharat DC‑001. It charges more slowly. If you are buying a used EV, check its socket first. A CCS2 plug may not fit.",
        },
        {
          kind: "text",
          text: "Electric scooters and autos are different too. Each company may use its own plug. Many come with a small charger that works in a normal wall socket. A fast charger for cars usually won’t work for them, so look for stations that show your type of vehicle.",
        },
      ],
    },
    {
      id: "find-yours",
      title: "How to find your plug",
      blocks: [
        {
          kind: "list",
          items: [
            "Open the charging flap and compare the socket with the shapes above.",
            "Read the charging part of your owner’s manual.",
            "Find the highest AC and DC charging power your car can take. You will need both numbers when you compare stations.",
          ],
        },
        {
          kind: "text",
          text: "The last point is important. If your car can take up to 50 kW, it won’t charge faster at a 120 kW station. The car and the charger always use a speed that is safe for both.",
        },
        {
          kind: "note",
          text: "Don’t use local or home-made adapters. Use an adapter only if your car company says it is safe for your car and for that type of charging.",
        },
        {
          kind: "text",
          text: "Add your EV to BatterCharge to see chargers that fit it. Then you don’t have to check the plug at every stop.",
        },
      ],
    },
  ],
  cta: {
    title: "See what’s near you",
    text: "Compare plugs, speeds and prices at stations in your area.",
    button: "Find chargers near you",
    href: LANDING_ROUTES.findNearby,
  },
};
