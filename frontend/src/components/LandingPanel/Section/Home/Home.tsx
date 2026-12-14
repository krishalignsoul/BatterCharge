import { HeroSection } from "./HeroSection";
import { PartnerLogos } from "./PartnerLogos";
import { HowItWorks } from "./HowItWorks";
import { ReliabilityFactsSection } from "./ReliabilityFactsSection";
import { ReviewsSection } from "./ReviewsSection";
import { FAQSection } from "./FAQSection";

export function Home() {
  return (
    <div className="bg-transparent">
      <HeroSection />
      <PartnerLogos />
      <HowItWorks />
      <ReliabilityFactsSection />
      <FAQSection />
      <ReviewsSection />
    </div>
  );
}
