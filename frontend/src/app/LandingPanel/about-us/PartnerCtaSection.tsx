import Button from "@/components/Button/Button";
import Container from "@/components/Container/Container";
import { LANDING_ROUTES } from "@/constants/routes";
import { ArrowUpRight } from "lucide-react";
import { PARTNER_CTA_DATA as data } from "@/content/LandingPanel/About/partnerCta";

export default function PartnerCtaSection() {
  return (
    <Container as="section" size="md" gutter="lg" className="py-16 text-center lg:py-28">
      <h2 className="text-title sm:max-lg:text-hero font-bold tracking-tight">
        {data.titleLead} <br /> {data.titleConnector} <span className="text-brand-heading">{data.titleAccent}</span>
      </h2>
      <Button href={LANDING_ROUTES.partner} size="lg" className="mt-8">
        {data.button} <ArrowUpRight size={18} aria-hidden />
      </Button>
    </Container>
  );
}
