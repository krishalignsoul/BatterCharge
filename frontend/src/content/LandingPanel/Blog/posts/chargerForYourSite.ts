import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const CHARGER_FOR_YOUR_SITE_POST: BlogPost = {
  slug: "choosing-a-charger-for-your-site",
  category: "For station hosts",
  title: "Match the charger to how long people park",
  summary: "The right charger for a hotel isn’t the right one for a highway café. Start with how visitors spend their time.",
  date: "2026-12-10",
  image: ASSETS.images.aboutPartners,
  imageAlt: "A row of public EV chargers beside marked parking bays",
  intro: [
    "A hotel guest has all night to charge. Someone stopping for lunch might have just half an hour. If you’re thinking about adding chargers to your property, that difference matters more than any number on a brochure.",
    "It’s tempting to pick the fastest charger you can afford. For many sites, a slower one is a better fit.",
  ],
  sections: [
    {
      id: "watch-the-car-park",
      title: "Watch the car park first",
      blocks: [
        {
          kind: "text",
          text: "Before you speak to a supplier, spend some time looking at how your parking is used. You want to know how long cars stay, when the busy hours are and whether the same people come back every day.",
        },
        {
          kind: "table",
          caption: "A starting point for matching chargers to stays",
          columns: ["Typical stay", "Example sites", "Charger to consider"],
          rows: [
            ["Overnight or all day", "Hotels, homes, offices", "AC, up to about 7.4 kW"],
            ["One to three hours", "Malls, cinemas, gyms", "Faster AC, or lower-power DC"],
            ["Under an hour", "Highway stops, cafés", "DC fast charging"],
          ],
        },
        {
          kind: "text",
          text: "Treat the table as a guide. A mall beside a highway may need both kinds, and an office with a delivery fleet may need fast charging between shifts.",
        },
      ],
    },
    {
      id: "think-in-energy",
      title: "Think in energy, not just speed",
      blocks: [
        {
          kind: "text",
          text: "Say a visitor wants to add 24 kWh. On a 7.4 kW AC charger, that takes a little over three hours. On a 60 kW DC charger, it could take around 25 minutes in ideal conditions.",
        },
        {
          kind: "text",
          text: "Real sessions usually take longer. Many cars accept less AC power than the charger offers, and DC charging slows as the battery fills. The comparison still tells you something useful. An employee who parks for eight hours gains nothing from the faster charger, while a family on a road trip won’t wait three hours for the slower one.",
        },
      ],
    },
    {
      id: "check-your-power",
      title: "Check your power supply",
      blocks: [
        {
          kind: "text",
          text: "Your electricity connection may decide the matter for you. Several AC chargers can often share a supply that couldn’t support one large DC charger. Ask a qualified electrician or your electricity distribution company how much spare load you have, and what it would cost to add more.",
        },
        {
          kind: "text",
          text: "Load management can help too. It shares the available power between cars, so you can install more charging points without sizing your connection for every one of them running at full speed.",
        },
      ],
    },
    {
      id: "small-things",
      title: "Get the small things right",
      blocks: [
        {
          kind: "list",
          items: [
            "Leave enough room for cables to reach ports on either side of a car.",
            "Keep the bays well lit and covered if you can.",
            "Mark the bays clearly so that other cars don’t block them.",
            "Put up signs from the entrance to the charger.",
            "Make sure the phone signal is good enough to start a session.",
            "Plan space for a second charger, even if you start with one.",
          ],
        },
        {
          kind: "note",
          text: "Tell drivers what to expect before they arrive. Opening hours, access rules and charging speed are the first things they check.",
        },
      ],
    },
  ],
  cta: {
    title: "Thinking about your own site?",
    text: "Tell us where you operate and how people use your parking.",
    button: "Partner with us",
    href: LANDING_ROUTES.partner,
  },
};
