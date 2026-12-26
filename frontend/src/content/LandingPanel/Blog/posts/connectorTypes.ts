import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const CONNECTOR_TYPES_POST: BlogPost = {
  slug: "ev-connector-types-in-india",
  category: "Charging basics",
  title: "CCS2, Type 2 or CHAdeMO? Know your connector",
  summary: "A plain guide to the plugs you’ll see at Indian charging stations and how to tell which one fits your EV.",
  date: "2026-12-18",
  image: ASSETS.images.aboutDrivers,
  imageAlt: "A driver plugging a charging cable into a white electric car",
  intro: [
    "Two chargers can sit side by side and only one might fit your car. The difference is the connector, the plug at the end of the cable.",
    "You don’t need to memorise every standard. Once you know the one or two your EV uses, you can ignore the rest.",
  ],
  sections: [
    {
      id: "ac-and-dc",
      title: "Start with AC and DC",
      blocks: [
        {
          kind: "text",
          text: "Batteries store direct current, or DC. The grid supplies alternating current, or AC. Something has to convert one to the other, and where that happens decides how fast you can charge.",
        },
        {
          kind: "text",
          text: "With AC charging, a converter inside the car does the job. It’s small, so charging is slower and suits places where you park for hours. With DC charging, the conversion happens inside the charger itself. That equipment is much larger and can send power straight to the battery, which is why highway fast chargers use DC.",
        },
      ],
    },
    {
      id: "connectors-at-a-glance",
      title: "The connectors at a glance",
      blocks: [
        {
          kind: "table",
          caption: "Common EV car connectors in India",
          columns: ["Connector", "Current", "Where you’ll find it"],
          rows: [
            ["Type 2", "AC", "Homes, offices, hotels and malls"],
            ["CCS2", "DC", "Fast chargers in cities and on highways"],
            ["CHAdeMO", "DC", "Some older or multi-standard fast chargers"],
          ],
        },
        {
          kind: "text",
          text: "Type 2 is a rounded plug with a flat top edge. CCS2 takes that same shape and adds two large DC pins underneath. That’s why a car with a CCS2 port can take a Type 2 plug in the upper half and a CCS2 plug across the whole port. It’s one port for both kinds of charging.",
        },
        {
          kind: "text",
          text: "CHAdeMO is a separate round DC connector developed in Japan. You may still see it at stations with several cables, but most new electric cars in India use CCS2 for fast charging.",
        },
      ],
    },
    {
      id: "older-and-smaller-evs",
      title: "Older cars, scooters and autos",
      blocks: [
        {
          kind: "text",
          text: "Some early electric cars and many fleet vehicles in India were built for the Bharat DC‑001 standard, which charges at lower power. If you’re buying a used EV, check its port before you assume that a CCS2 charger will fit.",
        },
        {
          kind: "text",
          text: "Electric scooters and three-wheelers are a different story. Their connectors vary by manufacturer, and many come with a portable charger that plugs into an ordinary socket. A car fast charger won’t usually work for them, so look for stations that list your vehicle type.",
        },
      ],
    },
    {
      id: "find-yours",
      title: "How to find yours",
      blocks: [
        {
          kind: "list",
          items: [
            "Open the charging flap and compare the port with the shapes described above.",
            "Check the charging section of your owner’s manual.",
            "Look for the highest AC and DC charging power your car accepts. You’ll need both numbers when you compare stations.",
          ],
        },
        {
          kind: "text",
          text: "The last point matters more than it seems. A car that accepts up to 50 kW won’t charge any faster at a 120 kW station. The car and the charger agree on a speed that’s safe for both, and the lower limit wins.",
        },
        {
          kind: "note",
          text: "Avoid improvised adapters. Use one only if your car’s manufacturer approves it for your model and for the type of charging you’re doing.",
        },
        {
          kind: "text",
          text: "Once you’ve added your EV to BatterCharge, you’ll see chargers that match its plug, so you won’t have to check the connector at every stop.",
        },
      ],
    },
  ],
  cta: {
    title: "See what’s near you",
    text: "Compare connectors, speeds and prices at stations in your area.",
    button: "Find nearby chargers",
    href: LANDING_ROUTES.findNearby,
  },
};
