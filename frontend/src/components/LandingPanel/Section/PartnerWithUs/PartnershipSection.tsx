import { Mail } from "lucide-react";
import { CONTACT_EMAIL } from "@/constants/common";
import { PARTNER_OPPORTUNITIES, PARTNERSHIP_DATA as data } from "@/constants/LandingPanel";

export function PartnershipSection() {
  return (
    <section>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
      </h1>
      <p className="mt-4 max-w-md leading-relaxed text-body">
        {data.description}
      </p>
      <ul className="mt-9 hidden gap-6 lg:grid">
        {PARTNER_OPPORTUNITIES.map(({ icon: Icon, title, detail }) => (
          <li key={title} className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface text-brand-ink">
              <Icon size={20} aria-hidden />
            </span>
            <div>
              <h2 className="font-bold">{title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-body">{detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <a href={`mailto:${CONTACT_EMAIL}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink hover:underline">
        <Mail size={16} aria-hidden /> {CONTACT_EMAIL}
      </a>
    </section>
  );
}
