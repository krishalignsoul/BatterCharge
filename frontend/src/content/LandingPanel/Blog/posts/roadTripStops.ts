import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const ROAD_TRIP_STOPS_POST: BlogPost = {
  slug: "planning-charging-stops-for-a-road-trip",
  category: "On the road",
  title: "How to plan charging stops for a long drive",
  summary: "Know how far your car can really go, choose good stops and always have a second choice.",
  date: "2026-11-28",
  image: ASSETS.images.aboutRoad,
  imageAlt: "A winding road through green mountain ridges",
  intro: [
    "On your daily drive, you know where to charge. A weekend trip to the hills is different. You drive further, there are fewer chargers and the weather can change.",
    "Plan for ten minutes before you leave, and you will worry much less.",
  ],
  sections: [
    {
      id: "use-your-real-range",
      title: "Know your real range",
      blocks: [
        {
          kind: "text",
          text: "Range means how far your car can go on one charge. The number in the brochure comes from a test. On a highway, your car will usually go less far. After a few long drives, look at the average energy use on your car’s screen and plan with that.",
        },
        { kind: "text", text: "These things make your range shorter:" },
        {
          kind: "list",
          items: [
            "Driving fast. The car uses much more energy to push through the air.",
            "Driving up long hills. The car gets some energy back when you brake on the way down, but not all of it.",
            "Using the AC or heater a lot.",
            "A full car, luggage on the roof or tyres with low air.",
          ],
        },
      ],
    },
    {
      id: "work-in-legs",
      title: "Split the trip into parts",
      blocks: [
        {
          kind: "text",
          text: "Think of your drive as a few short trips between chargers. Always arrive with some battery left. We suggest at least 15 to 20%, and more in the hills or where stations are far from each other.",
        },
        {
          kind: "text",
          text: "Two short stops are often better than one long stop. Fast (DC) charging is quickest when the battery is low, and gets slower as it fills. So stopping at around 80% can save you time.",
        },
        {
          kind: "note",
          text: "Start with a full battery if you can. If you charge at night at home or at your hotel, you may need one stop less.",
        },
      ],
    },
    {
      id: "choose-good-stops",
      title: "Choose good stops",
      blocks: [
        {
          kind: "text",
          text: "You will be there for some time, so choose a place with food, clean toilets and shade. If you charge while you eat lunch, you won’t feel like you are waiting.",
        },
        { kind: "text", text: "Check these things for every station:" },
        {
          kind: "list",
          items: [
            "It has the right plug for your car and can charge fast.",
            "It has more than one charger, in case one is busy or not working.",
            "It is open when you will arrive.",
            "It is on your side of the highway, or easy to reach.",
          ],
        },
        {
          kind: "text",
          text: "The BatterCharge trip planner suggests stops on your route. It shows about how much battery you will have at each stop and how long charging will take. You can compare stations and change a stop if you like another one more.",
        },
      ],
    },
    {
      id: "have-a-backup",
      title: "Always have a second choice",
      blocks: [
        {
          kind: "text",
          text: "Even a good station can stop working. For each stop, find a second charger that you can reach with the battery you have left. Before you drive past the second one, check that the first one is still working.",
        },
        {
          kind: "text",
          text: "Book a slot if you can, mainly on long weekends and festival holidays when highways are busy. Save the route on your phone too, because you may lose signal between towns.",
        },
      ],
    },
    {
      id: "if-you-run-low",
      title: "If your battery is low",
      blocks: [
        {
          kind: "text",
          text: "Slow down gently and turn off anything you don’t need. Driving at a lower, steady speed helps the most. Go to the nearest charger that fits your car, even if it is slower than the one you planned. A short charge there can be enough to reach a faster charger.",
        },
        {
          kind: "text",
          text: "Keep your roadside help number with you too. You probably won’t need it, but it is good to have.",
        },
      ],
    },
  ],
  cta: {
    title: "Plan your next trip",
    text: "See how BatterCharge helps you find stops, book a slot and check your costs.",
    button: "See all features",
    href: LANDING_ROUTES.features,
  },
};
