import type { Metadata } from "next";
import { TimelineContent } from "@/components/common/TimelineContent";
import { CONTACT_EMAIL } from "@/constants/common";
import { ContactForm } from "@/components/common/ContactForm";
import { PartnershipSection } from "@/components/LandingPanel/PartnerWithUs/PartnershipSection";

export const metadata: Metadata = {
  title: "Partner with us — BatterCharge",
  description: "Contact BatterCharge about hosting chargers, connecting a charging network or charging your fleet.",
};

export default function PartnerWithUsPage() {
  return (
    <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-10 sm:px-8 sm:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-24">
      <PartnershipSection />
      <hr className="section-divider -my-4 lg:hidden" />
      <TimelineContent animationNum={2} rootMargin="0px 0px -48px" className="grid min-w-0 motion-reduce:transition-none">
        <ContactForm email={CONTACT_EMAIL} partnership />
      </TimelineContent>
    </div>
  );
}
