import type { Metadata } from "next";
import { pageMetadata } from "@/content/LandingPanel/Contact/metadata";
import Container from "@/components/Container/Container";
import TimelineContent from "@/components/TimelineContent/TimelineContent";
import { siteConfig } from "@/config/landingpanel/site.config";
import ContactForm from "@/components/ContactForm/ContactForm";
import ContactDetailsSection from "./ContactDetailsSection";
import ContactHeroSection from "./ContactHeroSection";
import LocationSection from "./LocationSection";

export const metadata: Metadata = pageMetadata;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>;
}) {
  const partnership = (await searchParams).topic === "partnership";
  return (
    <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-24">
      <ContactHeroSection />
      <ContactDetailsSection />
      <hr className="section-divider -my-5 lg:hidden" />
      <TimelineContent animationNum={2} rootMargin="0px 0px -48px" className="grid min-w-0 motion-reduce:transition-none">
        <ContactForm email={siteConfig.contact.email} partnership={partnership} />
      </TimelineContent>
      <hr className="section-divider col-span-full -my-5 lg:-my-8 xl:-my-12" />
      <LocationSection />
    </Container>
  );
}
