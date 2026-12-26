export const featureBentoGrid = {
  heading: "What the app",
  highlight: "can do",
  slots: ["10:00", "10:30", "11:00"],
  start: "Start",
  finish: "Finish",
  range: "312 km",
  activity: [36, 62, 45, 80, 55, 95, 68],
  cards: [
    {
      id: "stationRadar",
      title: "Chargers near you",
      text: "Find stations with available chargers and compare prices before you leave.",
    },
    {
      id: "bookingSlots",
      title: "Book a slot",
      text: "Choose a time that works for you.",
    },
    {
      id: "tripRoute",
      title: "Plan a trip",
      text: "See where to stop on your route and how long each charge will take.",
    },
    {
      id: "rangeMeter",
      title: "Distance left",
      text: "See how far your EV can go before you need to charge.",
    },
    {
      id: "compatibility",
      title: "The right plug",
      text: "Choose your EV to see only the chargers that fit it.",
    },
    {
      id: "activityChart",
      title: "Your charging history",
      text: "See how much you charge and spend each month.",
    },
  ],
} as const;
