import { HeroSection } from "./HeroSection";
import { PartnerLogos } from "./PartnerLogos";
import { TeslaShowcaseSection } from "./TeslaShowcaseSection";
import { ChargingScrollStage } from "./ChargingScrollStage";
import { HowItWorks } from "./HowItWorks";
import { ReliabilityFactsSection } from "./ReliabilityFactsSection";
import { ReviewsSection } from "./ReviewsSection";
import { FAQSection } from "./FAQSection";
import { DownloadSection } from "./DownloadSection";

export function Home() {
  return (
    <div className="bg-transparent">
      <ChargingScrollStage>
        <HeroSection />
        <PartnerLogos />
        <TeslaShowcaseSection />
      </ChargingScrollStage>
      <HowItWorks />
      <ReliabilityFactsSection />
      <FAQSection />
      <ReviewsSection />
      <DownloadSection />
    </div>
  );
}
