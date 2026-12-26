import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const OPENING_A_STATION_POST: BlogPost = {
  slug: "before-you-open-a-charging-station",
  category: "For station hosts",
  title: "Before you open a charging station",
  summary: "Site, power, permissions, pricing and upkeep. The questions to answer before you spend on equipment.",
  date: "2026-11-20",
  image: ASSETS.images.aboutEngineers,
  imageAlt: "Two engineers reviewing a tablet beside an EV charger",
  imagePosition: "object-[center_25%]",
  intro: [
    "A charging station looks simple from the driver’s seat. Behind it are a power connection, a payment system, a maintenance plan and someone who answers the phone when a cable won’t release.",
    "Getting those pieces in order before you buy a charger will save you money and time later.",
  ],
  sections: [
    {
      id: "is-the-site-right",
      title: "Is the site right?",
      blocks: [
        {
          kind: "text",
          text: "Good charging sites are easy to reach, safe at night and close to something people want to do. Look at the traffic that passes, the EVs you already see nearby and the other chargers in the area. A station that’s often full may be a sign of demand. Three quiet ones may be a warning.",
        },
        {
          kind: "text",
          text: "If you don’t own the land, settle the agreement early. Make sure it covers how long you can stay, who pays for electrical work and what happens to the equipment if you leave.",
        },
      ],
    },
    {
      id: "power-and-permissions",
      title: "Power and permissions",
      blocks: [
        {
          kind: "text",
          text: "In India, you don’t need an electricity distribution licence to run a public charging station, because the government treats charging as a service. You still have to meet the technical, safety and performance standards that apply, along with any local rules.",
        },
        { kind: "text", text: "Speak to these people before you order anything:" },
        {
          kind: "list",
          items: [
            "Your electricity distribution company, about a new connection, the available load, the timeline and the EV tariff in your state.",
            "A licensed electrical contractor, about cabling, earthing and protection.",
            "Your local authority, about building and fire safety approvals.",
            "Your insurer, about cover for the equipment and the public.",
          ],
        },
        {
          kind: "note",
          text: "Rules and tariffs change, and they differ between states. Check the current Ministry of Power guidelines and ask your distribution company before you commit to a budget.",
        },
      ],
    },
    {
      id: "know-your-costs",
      title: "Know your costs",
      blocks: [
        {
          kind: "text",
          text: "The charger is only one line in the budget. Depending on the site, the power connection and civil work can be a large part of the total. List your one-time and monthly costs separately.",
        },
        {
          kind: "table",
          caption: "Costs to plan for",
          columns: ["One-time", "Every month"],
          rows: [
            ["Chargers and installation", "Electricity, including any fixed charges"],
            ["Power connection and cabling", "Rent or revenue share"],
            ["Civil work, canopy and signs", "Software and connectivity"],
            ["Approvals and inspections", "Maintenance, cleaning and support"],
          ],
        },
        {
          kind: "text",
          text: "Your income depends mostly on how many units you sell, so test your plan against a slow month as well as a good one. Usage often takes time to build.",
        },
      ],
    },
    {
      id: "running-it-every-day",
      title: "Running it every day",
      blocks: [
        {
          kind: "text",
          text: "Drivers remember the charger that didn’t work. Decide who will check the station, how quickly a fault gets fixed and who answers when a driver calls for help.",
        },
        {
          kind: "text",
          text: "Software does much of the daily work. It lets you see whether each charger is online, set prices and keep track of sessions and payments. Ask whether your equipment supports OCPP, an open standard that lets chargers and management software from different companies work together. It keeps your options open if you want to change either one later.",
        },
      ],
    },
    {
      id: "help-drivers-find-you",
      title: "Help drivers find you",
      blocks: [
        {
          kind: "text",
          text: "A new station needs to be on the map from the first day. List the exact location, connectors, charging speed, price and opening hours, and keep them up to date. An honest listing brings people back.",
        },
        {
          kind: "text",
          text: "BatterCharge works with property owners, charging networks and fleet operators to bring stations onto one map. We can also talk through the software and hardware you’ll need to run your own charging business.",
        },
      ],
    },
  ],
  cta: {
    title: "Planning a station?",
    text: "Tell us about your location and what you’d like to build.",
    button: "Partner with us",
    href: LANDING_ROUTES.partner,
  },
};
