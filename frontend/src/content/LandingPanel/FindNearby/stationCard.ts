export const stationCardContent = {
  focus: (name: string) => `Show ${name} on the map`,
  directions: (name: string) => `Get directions to ${name}`,
  distanceLabel: "Distance from city centre",
  distanceUnit: "km",
  available: "Available",
  perKwh: "per kWh",
  rating: "Rating",
} as const;
