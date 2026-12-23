export const stationCardContent = {
  focus: (name: string) => `Focus ${name} on map`,
  directions: (name: string) => `Get directions to ${name}`,
  distanceLabel: "Distance from city centre",
  distanceUnit: "km",
  available: "Available",
  perKwh: "per kWh",
  rating: "Rating",
} as const;
