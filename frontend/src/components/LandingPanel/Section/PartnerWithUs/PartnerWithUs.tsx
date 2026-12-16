import { CONTACT_EMAIL } from "@/constants/common";
import { ContactForm } from "@/components/LandingPanel/common/ContactForm";
import { PartnershipSection } from "./PartnershipSection";

export function PartnerWithUs() {
  return (
    <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-8 sm:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-24">
      <PartnershipSection />
      <hr className="section-divider -my-4 lg:hidden" />
      <ContactForm email={CONTACT_EMAIL} partnership />
    </div>
  );
}
