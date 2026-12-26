import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const ROAD_TRIP_STOPS_POST: BlogPost = {
  slug: "planning-charging-stops-for-a-road-trip",
  category: "On the road",
  title: "How to plan charging stops for a long drive",
  summary: "Work out your real range, choose stops you’ll enjoy and always have a second option.",
  date: "2026-11-28",
  image: ASSETS.images.aboutRoad,
  imageAlt: "A winding road through green mountain ridges",
  intro: [
    "On a familiar commute, you probably know where to plug in. A weekend drive through the hills is different. The distances are longer, the chargers are further apart and the weather has its own plans.",
    "Ten minutes of planning before you leave takes most of the worry out of it.",
  ],
  sections: [
    {
      id: "use-your-real-range",
      title: "Use your real range",
      blocks: [
        {
          kind: "text",
          text: "The range in the brochure comes from a standard test. Your own number will usually be lower on a highway. Look at the average consumption on your car’s display after a few longer drives and plan with that.",
        },
        { kind: "text", text: "Some things will eat into it:" },
        {
          kind: "list",
          items: [
            "High speeds, because air resistance rises quickly as you go faster.",
            "Long climbs. You’ll get some energy back on the way down through regenerative braking, but not all of it.",
            "Heavy use of the air conditioner or heater.",
            "A full car, a roof box or tyres that are low on air.",
          ],
        },
      ],
    },
    {
      id: "work-in-legs",
      title: "Break the trip into legs",
      blocks: [
        {
          kind: "text",
          text: "Think of the drive as a series of shorter trips between chargers. For each leg, aim to arrive with a comfortable reserve. We’d suggest at least 15 to 20%, and more in the hills or where stations are far apart.",
        },
        {
          kind: "text",
          text: "Two shorter stops often beat one long one. DC charging is quickest when the battery is fairly low and slows down as it fills, so stopping at around 80% can save time overall.",
        },
        {
          kind: "note",
          text: "Start with a full battery if you can. An overnight charge at home or at your hotel saves you the first stop.",
        },
      ],
    },
    {
      id: "choose-good-stops",
      title: "Choose stops you’ll enjoy",
      blocks: [
        {
          kind: "text",
          text: "You’ll be there for a while, so pick somewhere with food, clean toilets and shade. Line up a charging stop with lunch and you may hardly notice it.",
        },
        { kind: "text", text: "Check a few details for every station on your list:" },
        {
          kind: "list",
          items: [
            "It has your connector and enough power for a quick stop.",
            "It has more than one charging point, in case one is busy or down.",
            "It’s open when you expect to arrive.",
            "It’s on your side of the highway, or easy to reach from it.",
          ],
        },
        {
          kind: "text",
          text: "The BatterCharge trip planner suggests stops along your route and shows an estimated arrival charge and charging time for each one. You can compare nearby stations and swap a stop for one you like better.",
        },
      ],
    },
    {
      id: "have-a-backup",
      title: "Always have a backup",
      blocks: [
        {
          kind: "text",
          text: "Even a good station can have a bad day. For each stop, note a second charger that you could reach with the charge you’ll have left. Check that the first one is still working before you drive past the alternative.",
        },
        {
          kind: "text",
          text: "Book a slot where you can, particularly on long weekends and festival holidays when highways are busy. Save the route on your phone too, because the signal can drop between towns.",
        },
      ],
    },
    {
      id: "if-you-run-low",
      title: "If you’re running low",
      blocks: [
        {
          kind: "text",
          text: "Slow down gently and turn off anything you don’t need. A lower, steady speed makes the biggest difference. Head for the nearest compatible charger instead of the one you planned on, even if it’s slower. A short top-up at an AC charger can be enough to reach a faster one.",
        },
        {
          kind: "text",
          text: "Keep your roadside assistance number handy as well. You probably won’t need it, but it’s good to know it’s there.",
        },
      ],
    },
  ],
  cta: {
    title: "Plan your next drive",
    text: "See how BatterCharge helps you find stops, reserve a slot and track your costs.",
    button: "Explore features",
    href: LANDING_ROUTES.features,
  },
};
