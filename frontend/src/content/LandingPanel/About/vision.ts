import { ASSETS } from "@/constants/assets";

export const ABOUT_STORIES = [
  {
    image: ASSETS.images.aboutEngineers,
    imagePosition: "object-top lg:object-[78%_center]",
    imageAlt: "Two engineers reviewing a tablet beside an EV charger",
    label: "Our vision",
    title: "Who we are",
    intro:
      "We make an app for EV drivers and tools for people who run charging stations. Our work starts with a question every driver asks: will I be able to charge when I get there?",
    description:
      "Before they leave, drivers can check which chargers are available, which plug they have and what they cost. We also work with property owners, charging networks and companies with many EVs to put chargers in places people already visit.",
    goal: "We want charging on a new highway to be as easy as charging near your home.",
  },
  {
    image: ASSETS.images.aboutChargingBreak,
    imagePosition: "object-[center_30%] lg:object-[26%_center]",
    imageAlt: "A driver enjoying coffee overlooking the hills while her electric SUV charges",
    label: "Our mission",
    title: "Why we do it",
    intro:
      "A charging stop is a good time to walk, have a coffee or enjoy the view. But it’s hard to relax when you don’t know if you can reach the next charger.",
    description:
      "So we help drivers plan each stop. We look at how far their car can go and how much time they have. Before they leave, they can see how much charge they need, what it will cost and when they can drive again.",
    goal: "We want every driver to enjoy the long way without worry.",
  },
  {
    // https://unsplash.com/photos/2jRNVr0ac7s
    image: ASSETS.images.aboutDrivers,
    imageAlt: "A driver plugging a charging cable into a white electric car",
    label: "For drivers",
    title: "Your first charge",
    intro:
      "Two chargers can stand next to each other, but only one may fit your car. Nobody wants to find that out after parking.",
    description:
      "Add your EV to BatterCharge. You can then find chargers that fit it, check prices and book a time that works for you.",
    goal: "Your first public charge should be as easy as your fiftieth.",
  },
  {
    // https://unsplash.com/photos/cG15wsS8fqU
    image: ASSETS.images.aboutPartners,
    imageAlt: "A row of public EV chargers beside marked parking bays",
    label: "For station owners",
    title: "Where people park",
    intro:
      "A hotel guest can charge all night. Someone who stops for lunch may have only half an hour. The right charger depends on how long people stay.",
    description:
      "We work with property owners and charging networks to put these places on the map. Drivers can check the opening hours, who can enter and the charging speed before they arrive.",
    goal: "A good charging station is in a place where people already stop.",
  },
  {
    // https://unsplash.com/photos/-MoieDStIh4
    image: ASSETS.images.aboutRoad,
    imageAlt: "A winding road through green mountain ridges",
    label: "On the road",
    title: "Beyond the city",
    intro:
      "On your daily drive, you know where to charge. On a weekend trip to the hills, it helps to know how much battery you will have at the next stop.",
    description:
      "Our trip planner suggests stops on your route. For each stop, it shows about how much battery you will have when you arrive and how long charging will take. You can compare stations and choose where to take a break.",
    goal: "We want drivers to feel comfortable on new roads.",
  },
] as const;
