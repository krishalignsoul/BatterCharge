import type { Metadata } from "next";
import { pageMetadata } from "@/content/LandingPanel/PartnerWithUs/metadata";
import Container from "@/components/Container/Container";
import TimelineContent from "@/components/TimelineContent/TimelineContent";
import { siteConfig } from "@/config/landingpanel/site.config";
import ContactForm from "@/components/ContactForm/ContactForm";
import PartnershipSection from "./PartnershipSection";

export const metadata: Metadata = pageMetadata;

export default function PartnerWithUsPage() {
  return (
    <Container className="grid items-start gap-8 py-10 sm:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-24">
      <PartnershipSection />
      <hr className="section-divider -my-4 lg:hidden" />
      <TimelineContent animationNum={2} rootMargin="0px 0px -48px" className="grid min-w-0 motion-reduce:transition-none">
        <ContactForm email={siteConfig.contact.email} partnership />
      </TimelineContent>
    </Container>
  );
}
