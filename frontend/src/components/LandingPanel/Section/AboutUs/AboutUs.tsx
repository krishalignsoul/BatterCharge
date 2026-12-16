import { AboutHeroSection } from "./AboutHeroSection";
import { VisionSection } from "./VisionSection";
import { TeamGallery } from "./TeamGallery";
import { PartnerCtaSection } from "./PartnerCtaSection";

export function AboutUs() {
  return (
    <>
      <AboutHeroSection />
      <hr className="border-line" />
      <VisionSection />
      <TeamGallery />
      <PartnerCtaSection />
    </>
  );
}
