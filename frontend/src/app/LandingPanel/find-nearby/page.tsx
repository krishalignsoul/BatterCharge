import type { Metadata } from "next";
import { NearbyChargersMap } from "@/components/LandingPanel/Section/FindNearby";

export const metadata: Metadata = {
  title: "Find Nearby EV Chargers — BatterCharge",
  description:
    "Locate fast EV charging stations across India on our interactive live map.",
};

export default function FindNearbyPage() {
  return <NearbyChargersMap />;
}
