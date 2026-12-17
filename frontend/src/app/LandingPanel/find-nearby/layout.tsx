import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Find Nearby EV Chargers — BatterCharge",
  description:
    "Locate fast EV charging stations across India on our interactive live map.",
};

export default function FindNearbyLayout({ children }: { children: ReactNode }) {
  return children;
}
