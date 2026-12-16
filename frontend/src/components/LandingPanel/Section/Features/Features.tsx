import { FeaturesHeroSection } from "./FeaturesHeroSection";
import { FeatureListSection } from "./FeatureListSection";
import { ConnectedNetworksSection } from "./ConnectedNetworksSection";
import { EcosystemSection } from "./EcosystemSection";
import { DownloadCtaSection } from "./DownloadCtaSection";

export function Features() {
  return (
    <>
      <FeaturesHeroSection />
      <FeatureListSection />
      <EcosystemSection />
      <ConnectedNetworksSection />
      <DownloadCtaSection />
    </>
  );
}
