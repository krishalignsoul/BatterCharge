import { CONTACT_EMAIL } from "@/constants/common";
import { ContactForm } from "@/components/LandingPanel/common/ContactForm";
import { ContactDetailsSection } from "./ContactDetailsSection";
import { LocationSection } from "./LocationSection";

export function ContactUs({ partnership }: { partnership: boolean }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-24">
      <ContactDetailsSection />
      <hr className="section-divider -my-5 lg:hidden" />
      <ContactForm email={CONTACT_EMAIL} partnership={partnership} />
      <hr className="section-divider col-span-full -my-5 lg:-my-8 xl:-my-12" />
      <LocationSection />
    </div>
  );
}
