export const featureBentoGrid = {
  heading: "Charging tools",
  highlight: "at a glance",
  slots: ["10:00", "10:30", "11:00"],
  start: "Start",
  finish: "Finish",
  range: "312 km",
  activity: [36, 62, 45, 80, 55, 95, 68],
  cards: [
    {
      id: "stationRadar",
      title: "Nearby chargers",
      text: "Find stations with open connectors and compare prices before you leave.",
    },
    {
      id: "bookingSlots",
      title: "Slot booking",
      text: "Reserve a time that fits your day.",
    },
    {
      id: "tripRoute",
      title: "Trip planning",
      text: "See where to stop along your route and how long each charge will take.",
    },
    {
      id: "rangeMeter",
      title: "Remaining range",
      text: "Check how far your EV can go before the next stop.",
    },
    {
      id: "compatibility",
      title: "Compatible connectors",
      text: "Choose your EV to see chargers that match its plug.",
    },
    {
      id: "activityChart",
      title: "Charging activity",
      text: "Track monthly energy use and charging costs.",
    },
  ],
} as const;
