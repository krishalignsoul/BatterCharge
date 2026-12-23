import Link from "next/link";
import { LANDING_ROUTES } from "@/constants/routes";
import { ArrowUpRight } from "lucide-react";
import { PARTNER_CTA_DATA as data } from "@/content/LandingPanel/About/partnerCta";

export function PartnerCtaSection() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16 text-center lg:py-28">
      <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
        {data.titleLead} <br /> {data.titleConnector} <span className="text-brand-heading">{data.titleAccent}</span>
      </h2>
      <Link href={LANDING_ROUTES.partner} className="mt-8 inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background hover:bg-body">
        {data.button} <ArrowUpRight size={18} aria-hidden />
      </Link>
    </section>
  );
}
