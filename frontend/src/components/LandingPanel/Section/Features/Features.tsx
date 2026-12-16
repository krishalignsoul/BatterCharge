import FeatureBentoGrid from "@/components/ui/bento-grid-01";
import { FeaturesHeroSection } from "./FeaturesHeroSection";
import { FeatureListSection } from "./FeatureListSection";

export function Features() {
  return (
    <>
      <FeaturesHeroSection />
      <FeatureListSection />
      <FeatureBentoGrid />
    </>
  );
}
