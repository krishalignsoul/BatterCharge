import { CONTACT_EMAIL } from "@/constants";
import { ContactForm } from "./ContactForm";
import { ContactHeroSection } from "./ContactHeroSection";
import { ContactDetailsSection } from "./ContactDetailsSection";
import { LocationSection } from "./LocationSection";

export function ContactUs({ partnership }: { partnership: boolean }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-24">
      <ContactHeroSection />
      <ContactDetailsSection />
      <ContactForm email={CONTACT_EMAIL} partnership={partnership} />
      <LocationSection />
    </div>
  );
}
