import { ASSETS } from "@/constants/assets";

export const ABOUT_STORIES = [
  {
    image: ASSETS.images.aboutEngineers,
    imagePosition: "object-top lg:object-[78%_center]",
    imageAlt: "Two engineers reviewing a tablet beside an EV charger",
    label: "Our vision",
    title: "Who we are",
    intro:
      "We build tools for EV drivers and the people who run charging stations. Our work starts with a question every driver asks before a stop. Will I be able to charge when I get there?",
    description:
      "Drivers can check availability, connector types and prices before setting out. We also work with property owners, charging networks and fleet operators to bring chargers to the places people already visit.",
    goal: "Our goal is to make charging as predictable on an unfamiliar highway as it is close to home.",
  },
  {
    image: ASSETS.images.aboutChargingBreak,
    imagePosition: "object-[center_30%] lg:object-[26%_center]",
    imageAlt: "A driver enjoying coffee overlooking the hills while her electric SUV charges",
    label: "Our mission",
    title: "Why we do it",
    intro:
      "A charging stop can be a chance to stretch your legs, grab a coffee or take in the view. It’s harder to enjoy that break when you’re wondering whether the next charger is within reach.",
    description:
      "That’s why we help drivers plan each stop around their car’s range and the time they have. Before they leave, they can see how much charge they’ll need, what it will cost and when they can get back on the road.",
    goal: "We want every driver to feel confident taking the scenic route.",
  },
  {
    // https://unsplash.com/photos/2jRNVr0ac7s
    image: ASSETS.images.aboutDrivers,
    imageAlt: "A driver plugging a charging cable into a white electric car",
    label: "For drivers",
    title: "Your first charge",
    intro:
      "Two chargers can sit side by side and only one might fit your car. That’s a frustrating thing to discover when you’ve already pulled into the bay.",
    description:
      "Add your EV to BatterCharge and you can filter stations by connector type. Pick a compatible charger, check the price per unit and reserve a time that works for you.",
    goal: "Your first public charge should feel as easy as your fiftieth.",
  },
  {
    // https://unsplash.com/photos/cG15wsS8fqU
    image: ASSETS.images.aboutPartners,
    imageAlt: "A row of public EV chargers beside marked parking bays",
    label: "For station hosts",
    title: "Where people park",
    intro:
      "A hotel guest has all night to charge. Someone stopping for lunch might have just half an hour. The right charger for a site depends on how people spend their time there.",
    description:
      "We work with property owners and charging networks to bring those stops onto the map. Drivers can check opening hours, access and charging speed before they turn into the car park.",
    goal: "A good charging spot fits naturally into someone’s day.",
  },
  {
    // https://unsplash.com/photos/-MoieDStIh4
    image: ASSETS.images.aboutRoad,
    imageAlt: "A winding road through green mountain ridges",
    label: "On the road",
    title: "Beyond the city",
    intro:
      "On a familiar commute, you probably know where to plug in. On a weekend drive through the hills, it helps to know how much battery you’ll have left at the next stop.",
    description:
      "Our trip planner shows suggested stops along your route, with an estimated arrival charge and charging time for each one. You can compare nearby stations and choose where to take a break.",
    goal: "We want more drivers to feel at home on unfamiliar roads.",
  },
] as const;
