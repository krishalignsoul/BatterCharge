import { HeroSection } from "./HeroSection";
import { PartnerLogos } from "./PartnerLogos";
import { HowItWorks } from "./HowItWorks";
import { FAQSection } from "./FAQSection";

export function Home() {
  return (
    <div id="features" className="bg-transparent">
      <HeroSection />
      <PartnerLogos />
      <HowItWorks />
      <FAQSection />
    </div>
  );
}
