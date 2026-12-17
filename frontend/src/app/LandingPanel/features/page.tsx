import type { Metadata } from "next";
import FeatureBentoGrid from "@/components/common/bento-grid-01";
import { FeaturesHeroSection } from "@/components/LandingPanel/Features/FeaturesHeroSection";
import { FeatureListSection } from "@/components/LandingPanel/Features/FeatureListSection";

export const metadata: Metadata = {
  title: "EV charging features — BatterCharge",
  description: "Find compatible chargers, plan stops, reserve a slot and track your charging costs with BatterCharge.",
};

export default function FeaturesPage() {
  return (
    <>
      <FeaturesHeroSection />
      <FeatureListSection />
      <FeatureBentoGrid />
    </>
  );
}
