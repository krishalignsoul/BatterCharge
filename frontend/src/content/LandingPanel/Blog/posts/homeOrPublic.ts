import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const HOME_OR_PUBLIC_POST: BlogPost = {
  slug: "home-or-public-charging",
  category: "Charging basics",
  title: "Home or public charging? How to use both",
  summary: "Home charging is best for daily use. Public charging helps with everything else. See how to use both.",
  date: "2026-12-05",
  image: ASSETS.images.heroEvCharging,
  imageAlt: "A dark electric car plugged into a public charger in a car park at dusk",
  intro: [
    "New EV owners often ask: is it better to charge at home or at a station? For most people, the answer is both.",
    "How much you use each one depends on where you park at night and how far you drive.",
  ],
  sections: [
    {
      id: "side-by-side",
      title: "Home and public charging",
      blocks: [
        {
          kind: "table",
          caption: "How home and public charging are different",
          columns: ["", "Home", "Public"],
          rows: [
            ["Best for", "Daily charging", "Long drives and quick charging"],
            ["Speed", "Slow (AC)", "Slow (AC) or fast (DC)"],
            ["Cost", "Your home electricity rate, plus any setup cost", "The station decides the price"],
            ["You’ll need", "A parking place with safe wiring", "An available charger that fits your car"],
          ],
        },
      ],
    },
    {
      id: "charging-at-home",
      title: "Charging at home",
      blocks: [
        {
          kind: "text",
          text: "If you have your own parking place, home charging is very easy. Plug in at night, and your car is charged in the morning.",
        },
        {
          kind: "text",
          text: "Many EVs come with a small charger for a 15 or 16 amp socket. It gives about 3 kW. This is slow, but one night is often enough for a day of city driving. A wall charger is faster. It often gives about 7 kW on a normal single-phase home connection, if your car can take that much.",
        },
        { kind: "text", text: "An EV uses a lot of power for many hours, so your wiring must be safe:" },
        {
          kind: "list",
          items: [
            "Ask a qualified electrician to check your wiring, earthing and sanctioned load (the power your home is allowed to use).",
            "Use a separate line for the charger, with the right safety switch.",
            "Don’t use an extension cord or a multi-plug.",
            "If the plug or socket feels hot, stop charging and get help.",
          ],
        },
      ],
    },
    {
      id: "living-in-an-apartment",
      title: "If you live in a flat",
      blocks: [
        {
          kind: "text",
          text: "Shared parking needs more planning. Talk to your housing society or building manager early. You need to agree on where the charger will be, where the cable will go and how you will pay for the electricity you use.",
        },
        {
          kind: "text",
          text: "If many people in your building have EVs, a few shared chargers may be easier than one for each car. Some electricity companies also have a separate connection or rate for EVs, so ask yours.",
        },
      ],
    },
    {
      id: "when-public-makes-sense",
      title: "When to use public charging",
      blocks: [
        {
          kind: "text",
          text: "You can have an EV even if you can’t charge at home. Many public chargers are in places you already go, like offices, malls and supermarkets. Your car charges while you work or shop, so you don’t have to wait.",
        },
        {
          kind: "text",
          text: "Public fast charging also helps on long drives, on days when you forgot to charge at home and when your plans change. If you use it every week, find two or three stations you like, so you always have a second choice.",
        },
      ],
    },
    {
      id: "looking-after-the-battery",
      title: "Take care of your battery",
      blocks: [
        {
          kind: "text",
          text: "Your car controls its own charging, so you don’t need to worry each time. For some batteries, many car companies suggest charging to around 80% each day. For others, they suggest a full charge regularly. Follow your owner’s manual, because it depends on the battery in your car.",
        },
        {
          kind: "note",
          text: "Fast charging sometimes is fine. These cars are made for it. For daily use, slow charging is better for the battery and often cheaper.",
        },
      ],
    },
  ],
  cta: {
    title: "Find a charger you can use often",
    text: "Look for chargers near your home, your office or places you already go.",
    button: "Find chargers near you",
    href: LANDING_ROUTES.findNearby,
  },
};
