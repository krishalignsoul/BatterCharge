import { ChargingScrollStage } from "./ChargingScrollStage";
import { HeroSection } from "./HeroSection";
import { PartnerLogos } from "./PartnerLogos";
import { TeslaShowcaseSection } from "./TeslaShowcaseSection";
import { HowItWorks } from "./HowItWorks";
import { ReliabilityFactsSection } from "./ReliabilityFactsSection";
import { FAQSection } from "./FAQSection";
import { ReviewsSection } from "./ReviewsSection";
import { DownloadSection } from "./DownloadSection";

export default function LandingHomePage() {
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

