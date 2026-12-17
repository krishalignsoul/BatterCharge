import { ChargingScrollStage } from "@/components/LandingPanel/Home/ChargingScrollStage";
import { HeroSection } from "@/components/LandingPanel/Home/HeroSection";
import { PartnerLogos } from "@/components/LandingPanel/Home/PartnerLogos";
import { TeslaShowcaseSection } from "@/components/LandingPanel/Home/TeslaShowcaseSection";
import { HowItWorks } from "@/components/LandingPanel/Home/HowItWorks";
import { ReliabilityFactsSection } from "@/components/LandingPanel/Home/ReliabilityFactsSection";
import { FAQSection } from "@/components/LandingPanel/Home/FAQSection";
import { ReviewsSection } from "@/components/LandingPanel/Home/ReviewsSection";
import { DownloadSection } from "@/components/LandingPanel/Home/DownloadSection";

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

