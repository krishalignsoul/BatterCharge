import type { Metadata } from "next";
import { pageMetadata } from "@/content/LandingPanel/Features/metadata";
import FeatureBentoGrid from "./FeatureBentoGrid";
import { FeaturesHeroSection } from "./FeaturesHeroSection";
import { FeatureListSection } from "./FeatureListSection";

export const metadata: Metadata = pageMetadata;

export default function FeaturesPage() {
  return (
    <>
      <FeaturesHeroSection />
      <FeatureListSection />
      <FeatureBentoGrid />
    </>
  );
}
