import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const OPENING_A_STATION_POST: BlogPost = {
  slug: "before-you-open-a-charging-station",
  category: "For station owners",
  title: "Before you open a charging station",
  summary: "Place, power, permissions, costs and repairs. Check these things before you buy a charger.",
  date: "2026-11-20",
  image: ASSETS.images.aboutEngineers,
  imageAlt: "Two engineers reviewing a tablet beside an EV charger",
  imagePosition: "object-[center_25%]",
  intro: [
    "For a driver, a charging station looks simple. But the owner needs a power connection, a payment system, a plan for repairs and someone to answer the phone when a driver needs help.",
    "Plan these things before you buy a charger. It will save you time and money later.",
  ],
  sections: [
    {
      id: "is-the-site-right",
      title: "Is it a good place?",
      blocks: [
        {
          kind: "text",
          text: "A good place is easy to reach, safe at night and near shops, food or other things people need. Look at how many cars pass, how many EVs you see and which chargers are already there. If a station nearby is often full, more people may need chargers. If three stations are empty, be careful.",
        },
        {
          kind: "text",
          text: "If you don’t own the land, make a written agreement early. It should say how long you can stay, who pays for the electrical work and what happens to the chargers if you leave.",
        },
      ],
    },
    {
      id: "power-and-permissions",
      title: "Power and permissions",
      blocks: [
        {
          kind: "text",
          text: "In India, you don’t need an electricity distribution licence to run a public charging station, because the government sees charging as a service. But you must still follow the technical, safety and performance rules, and any local rules.",
        },
        { kind: "text", text: "Talk to these people before you buy anything:" },
        {
          kind: "list",
          items: [
            "Your electricity company. Ask about a new connection, how much power you can get, how long it takes and the EV rate in your state.",
            "A licensed electrical contractor. Ask about cables, earthing and safety.",
            "Your local authority. Ask about building and fire safety permissions.",
            "Your insurance company. Ask about cover for your chargers and for the people who use them.",
          ],
        },
        {
          kind: "note",
          text: "Rules and electricity rates can change, and each state is different. Before you fix your budget, read the latest Ministry of Power guidelines and ask your electricity company.",
        },
      ],
    },
    {
      id: "know-your-costs",
      title: "Know your costs",
      blocks: [
        {
          kind: "text",
          text: "The charger is only one of your costs. The power connection and building work can also cost a lot. Make two lists: costs you pay once, and costs you pay every month.",
        },
        {
          kind: "table",
          caption: "Costs to plan for",
          columns: ["Pay once", "Pay every month"],
          rows: [
            ["Chargers and fitting them", "Electricity, with any fixed charges"],
            ["Power connection and cables", "Rent, or a share of your income"],
            ["Building work, roof and signs", "Software and internet"],
            ["Permissions and safety checks", "Repairs, cleaning and customer help"],
          ],
        },
        {
          kind: "text",
          text: "Your income depends mostly on how many units you sell. Check that your plan works in a slow month too, not only in a good one. It often takes time to get regular customers.",
        },
      ],
    },
    {
      id: "running-it-every-day",
      title: "Running it every day",
      blocks: [
        {
          kind: "text",
          text: "Drivers remember a charger that didn’t work. Decide who will check the station, how fast problems will be fixed and who will answer when a driver calls.",
        },
        {
          kind: "text",
          text: "Software does much of the daily work. It shows if each charger is online, and lets you set prices and check payments. Ask the seller if the charger supports OCPP. This is a common standard that lets chargers and software from different companies work together. It makes it easier to change your charger or software later.",
        },
      ],
    },
    {
      id: "help-drivers-find-you",
      title: "Help drivers find you",
      blocks: [
        {
          kind: "text",
          text: "Put your station on the map from the first day. Show the exact place, plugs, charging speed, price and opening hours. Keep these details correct, and drivers will trust you and come back.",
        },
        {
          kind: "text",
          text: "BatterCharge works with property owners, charging networks and companies with many EVs to put stations on one map. We can also help you understand the software and hardware you need for your own charging business.",
        },
      ],
    },
  ],
  cta: {
    title: "Want to open a station?",
    text: "Tell us about your place and what you want to build.",
    button: "Partner with us",
    href: LANDING_ROUTES.partner,
  },
};
