import { TimelineContent } from "@/components/common/TimelineContent/TimelineContent";
import { CONTACT_EMAIL } from "@/constants/common";
import { ContactForm } from "@/components/LandingPanel/common/ContactForm";
import { ContactDetailsSection } from "./ContactDetailsSection";
import { ContactHeroSection } from "./ContactHeroSection";
import { LocationSection } from "./LocationSection";

export function ContactUs({ partnership }: { partnership: boolean }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-24">
      <ContactHeroSection />
      <ContactDetailsSection />
      <hr className="section-divider -my-5 lg:hidden" />
      <TimelineContent animationNum={2} rootMargin="0px 0px -48px" className="grid min-w-0 motion-reduce:transition-none">
        <ContactForm floatingLabels email={CONTACT_EMAIL} partnership={partnership} />
      </TimelineContent>
      <hr className="section-divider col-span-full -my-5 lg:-my-8 xl:-my-12" />
      <LocationSection />
    </div>
  );
}
