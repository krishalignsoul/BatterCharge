import FAQ from "@/components/FAQ/FAQ";
import { faq } from "@/content/LandingPanel/Home/faq";

export default function FAQSection() {
  return (
    <FAQ
      id="faq"
      label={faq.badge}
      heading={faq.headingDark}
      highlight={faq.headingAccent}
      subtitle={faq.subtitle}
      items={faq.items}
    />
  );
}
