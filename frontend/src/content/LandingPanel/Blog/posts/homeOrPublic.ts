import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const HOME_OR_PUBLIC_POST: BlogPost = {
  slug: "home-or-public-charging",
  category: "Charging basics",
  title: "Home or public charging? How to use both",
  summary: "Home charging covers the everyday. Public charging covers the rest. Here’s how to find the right mix for you.",
  date: "2026-12-05",
  image: ASSETS.images.heroEvCharging,
  imageAlt: "A dark electric car plugged into a public charger in a car park at dusk",
  intro: [
    "New EV owners often ask which is better, charging at home or at a station. For most people the answer is both, in different amounts.",
    "The right mix depends on where you park at night and how far you drive.",
  ],
  sections: [
    {
      id: "side-by-side",
      title: "Side by side",
      blocks: [
        {
          kind: "table",
          caption: "Home and public charging compared",
          columns: ["", "Home", "Public"],
          rows: [
            ["Best for", "Daily top-ups", "Long drives and quick top-ups"],
            ["Speed", "Slower AC", "AC or DC fast charging"],
            ["Cost", "Your electricity tariff, plus any setup", "Set by the station"],
            ["You’ll need", "A parking spot with safe wiring", "A compatible, available charger"],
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
          text: "If you have your own parking spot, home charging is hard to beat for convenience. You plug in at night and wake up to a charged car.",
        },
        {
          kind: "text",
          text: "Many EVs come with a portable charger for a 15 or 16 amp socket. It draws roughly 3 kW, which is slow but often enough to replace a day of city driving overnight. A dedicated wall charger is faster, commonly around 7 kW on a single-phase connection, as long as your car can accept that much.",
        },
        { kind: "text", text: "An EV draws a lot of power for hours at a time, so take the wiring seriously:" },
        {
          kind: "list",
          items: [
            "Ask a qualified electrician to check your wiring, earthing and sanctioned load.",
            "Use a dedicated circuit with the right protection.",
            "Don’t use an extension cord or a multi-plug adapter.",
            "Stop and get help if the plug or socket feels hot.",
          ],
        },
      ],
    },
    {
      id: "living-in-an-apartment",
      title: "Living in an apartment",
      blocks: [
        {
          kind: "text",
          text: "Shared parking takes more planning. Speak to your housing society or building manager early. You’ll need to agree on where the charger goes, how the cable is routed and how your electricity use is metered and billed.",
        },
        {
          kind: "text",
          text: "If several residents drive EVs, a few shared chargers may be simpler than one for every bay. Some electricity distribution companies also offer a separate EV connection or tariff, so ask yours what’s available.",
        },
      ],
    },
    {
      id: "when-public-makes-sense",
      title: "When public charging makes sense",
      blocks: [
        {
          kind: "text",
          text: "You can own an EV without a charger at home. Plenty of public chargers are in places you already visit, such as offices, malls and supermarkets. Charging while you do something else means that you’re not really waiting.",
        },
        {
          kind: "text",
          text: "Public fast charging also covers what home charging can’t. It’s there for the long drive, the forgotten plug and the day when plans change. If you depend on it every week, find two or three stations you like and keep one as a backup.",
        },
      ],
    },
    {
      id: "looking-after-the-battery",
      title: "Looking after the battery",
      blocks: [
        {
          kind: "text",
          text: "Your car manages its own charging, so there’s no need to worry over every session. Many manufacturers suggest a daily limit of around 80% for some battery types, while others recommend regular full charges. Follow the advice in your owner’s manual, because it depends on the battery in your car.",
        },
        {
          kind: "note",
          text: "Occasional fast charging is what these cars are built for. If you have slower charging available for everyday use, it’s gentler on the battery and often cheaper.",
        },
      ],
    },
  ],
  cta: {
    title: "Find your regular spot",
    text: "Look for chargers near your home, your office or the places you already visit.",
    button: "Find nearby chargers",
    href: LANDING_ROUTES.findNearby,
  },
};
