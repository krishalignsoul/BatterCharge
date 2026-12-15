const capacityKwh = 40;
const startPercent = 20;
const pricePerKwh = 18;

export const CHARGE_ESTIMATE_DATA = {
  capacityKwh,
  startPercent,
  pricePerKwh,
  initialTarget: 80,
  watermark: "CHARGE",
  titleLead: "What would",
  titleEnd: "a charge",
  titleAccent: "cost?",
  description: `Try a sample session with a ${capacityKwh} kWh battery starting at ${startPercent}%. Move the slider to see how your target changes the cost at ₹${pricePerKwh} per kWh.`,
  targetLabel: "Target charge",
  energyLabel: "Energy added",
  costLabel: "Estimated cost",
  note: "This example excludes charging losses and extra fees.",
} as const;
