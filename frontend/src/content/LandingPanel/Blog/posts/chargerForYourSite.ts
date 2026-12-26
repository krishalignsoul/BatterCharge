import type { BlogPost } from "@/lib/blog.types";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";

export const CHARGER_FOR_YOUR_SITE_POST: BlogPost = {
  slug: "choosing-a-charger-for-your-site",
  category: "For station owners",
  title: "Choose a charger by how long people park",
  summary: "A hotel and a highway café need different chargers. First, look at how long your visitors stay.",
  date: "2026-12-10",
  image: ASSETS.images.aboutPartners,
  imageAlt: "A row of public EV chargers beside marked parking bays",
  intro: [
    "A hotel guest can charge all night. Someone who stops for lunch may have only half an hour. If you want to put chargers at your place, this is the most important thing to think about.",
    "You may want to buy the fastest charger you can. But for many places, a slower one is better.",
  ],
  sections: [
    {
      id: "watch-the-car-park",
      title: "Look at your car park first",
      blocks: [
        {
          kind: "text",
          text: "Before you talk to a seller, watch how people use your parking. Find out how long cars stay, which hours are busy and if the same people come every day.",
        },
        {
          kind: "table",
          caption: "Which charger to choose",
          columns: ["How long people stay", "Places", "Charger to choose"],
          rows: [
            ["Overnight or all day", "Hotels, homes, offices", "AC, up to about 7.4 kW"],
            ["One to three hours", "Malls, cinemas, gyms", "Faster AC, or small DC"],
            ["Under an hour", "Highway stops, cafés", "DC fast charging"],
          ],
        },
        {
          kind: "text",
          text: "Use this table only as a guide. A mall near a highway may need both types. An office with delivery vehicles may need fast charging between shifts.",
        },
      ],
    },
    {
      id: "think-in-energy",
      title: "Speed is not everything",
      blocks: [
        {
          kind: "text",
          text: "Let’s say a visitor wants to add 24 kWh (24 units). A 7.4 kW AC charger takes a little more than three hours. A 60 kW DC charger could take about 25 minutes if everything is perfect.",
        },
        {
          kind: "text",
          text: "Real charging usually takes longer. Many cars can’t use the full power of an AC charger, and DC charging gets slower as the battery fills. But the example still helps. A worker who parks for eight hours does not need a fast charger. A family on a road trip will not wait three hours for a slow one.",
        },
      ],
    },
    {
      id: "check-your-power",
      title: "Check your power supply",
      blocks: [
        {
          kind: "text",
          text: "Your power connection may decide which charger you can use. A connection that is too small for one big DC charger can often run several AC chargers. Ask a qualified electrician or your electricity company how much extra power you can use, and what it costs to get more.",
        },
        {
          kind: "text",
          text: "You can also use a system that shares the power between cars. This is called load management. It lets you put in more chargers without a much bigger power connection.",
        },
      ],
    },
    {
      id: "small-things",
      title: "Small things that help",
      blocks: [
        {
          kind: "list",
          items: [
            "Leave enough space for the cable to reach both sides of a car.",
            "Add good lights, and a roof if you can.",
            "Mark the charging spots clearly, so other cars don’t block them.",
            "Put signs from the entrance to the charger.",
            "Check that phones get a good signal, because drivers need it to start charging.",
            "Keep space for a second charger, even if you start with one.",
          ],
        },
        {
          kind: "note",
          text: "Give drivers the details before they arrive. They first check the opening hours, who can enter and the charging speed.",
        },
      ],
    },
  ],
  cta: {
    title: "Want chargers at your place?",
    text: "Tell us where you are and how people use your parking.",
    button: "Partner with us",
    href: LANDING_ROUTES.partner,
  },
};
