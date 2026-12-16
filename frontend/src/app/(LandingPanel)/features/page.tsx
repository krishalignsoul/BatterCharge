import type { Metadata } from "next";
import { Features } from "@/components/LandingPanel/Section/Features";

export const metadata: Metadata = {
  title: "EV charging features — BatterCharge",
  description: "Find compatible chargers, plan stops, reserve a slot and track your charging costs with BatterCharge.",
};

export default function FeaturesPage() {
  return <Features />;
}
