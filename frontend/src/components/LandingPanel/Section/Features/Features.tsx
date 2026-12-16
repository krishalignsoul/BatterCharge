import { FeaturesHeroSection } from "./FeaturesHeroSection";
import { FeatureListSection } from "./FeatureListSection";
import { ConnectedNetworksSection } from "./ConnectedNetworksSection";
import { ChargeEstimate } from "./ChargeEstimate";
import { DownloadCtaSection } from "./DownloadCtaSection";

export function Features() {
  return (
    <>
      <FeaturesHeroSection />
      <FeatureListSection />
      <ChargeEstimate />
      <ConnectedNetworksSection />
      <DownloadCtaSection />
    </>
  );
}
