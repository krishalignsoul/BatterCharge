import type { Metadata } from "next";
import { Fragment } from "react";
import { ABOUT_STORIES } from "@/constants/LandingPanel";
import { AboutHeroSection } from "@/components/LandingPanel/AboutUs/AboutHeroSection";
import { VisionSection } from "@/components/LandingPanel/AboutUs/VisionSection";
import { JourneySection } from "@/components/LandingPanel/AboutUs/JourneySection";
import { TeamGallery } from "@/components/LandingPanel/AboutUs/TeamGallery";
import { PartnerCtaSection } from "@/components/LandingPanel/AboutUs/PartnerCtaSection";

export const metadata: Metadata = {
  title: "About Us — BatterCharge",
  description: "Learn how BatterCharge helps EV drivers find, reserve and pay for charging across India.",
};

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
