import type { Metadata } from "next";
import { pageMetadata } from "@/content/LandingPanel/About/metadata";
import { Fragment } from "react";
import { ABOUT_STORIES } from "@/content/LandingPanel/About/vision";
import { AboutHeroSection } from "./AboutHeroSection";
import { VisionSection } from "./VisionSection";
import { JourneySection } from "./JourneySection";
import { TeamGallery } from "./TeamGallery";
import { PartnerCtaSection } from "./PartnerCtaSection";

export const metadata: Metadata = pageMetadata;

export default function AboutUsPage() {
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
