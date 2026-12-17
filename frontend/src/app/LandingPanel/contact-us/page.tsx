import type { Metadata } from "next";
import { TimelineContent } from "@/components/common/TimelineContent";
import { CONTACT_EMAIL } from "@/constants/common";
import { ContactForm } from "@/components/common/ContactForm";
import { ContactDetailsSection } from "@/components/LandingPanel/ContactUs/ContactDetailsSection";
import { ContactHeroSection } from "@/components/LandingPanel/ContactUs/ContactHeroSection";
import { LocationSection } from "@/components/LandingPanel/ContactUs/LocationSection";

export const metadata: Metadata = {
  title: "Contact Us — BatterCharge",
  description: "Get help with EV charging, bookings, payments or setting up a charging station.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>;
}) {
  const partnership = (await searchParams).topic === "partnership";
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-24">
      <ContactHeroSection />
      <ContactDetailsSection />
      <hr className="section-divider -my-5 lg:hidden" />
      <TimelineContent animationNum={2} rootMargin="0px 0px -48px" className="grid min-w-0 motion-reduce:transition-none">
        <ContactForm email={CONTACT_EMAIL} partnership={partnership} />
      </TimelineContent>
      <hr className="section-divider col-span-full -my-5 lg:-my-8 xl:-my-12" />
      <LocationSection />
    </div>
  );
}
