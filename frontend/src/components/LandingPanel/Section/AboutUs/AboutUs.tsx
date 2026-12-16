import { Fragment } from "react";
import { ABOUT_STORIES } from "@/constants/LandingPanel";
import { AboutHeroSection } from "./AboutHeroSection";
import { VisionSection } from "./VisionSection";
import { JourneySection } from "./JourneySection";
import { TeamGallery } from "./TeamGallery";
import { PartnerCtaSection } from "./PartnerCtaSection";

export function AboutUs() {
  return (
    <>
      <AboutHeroSection />
      {ABOUT_STORIES.map((story, index) => (
        <Fragment key={story.label}>
          <hr className="border-line" />
          <VisionSection data={story} imageRight={index % 2 === 1} />
        </Fragment>
      ))}
      <JourneySection />
      <TeamGallery />
      <PartnerCtaSection />
    </>
  );
}
