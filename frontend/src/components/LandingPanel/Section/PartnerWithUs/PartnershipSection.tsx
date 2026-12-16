import { Mail } from "lucide-react";
import { TimelineContent } from "@/components/common/TimelineContent/TimelineContent";
import { CONTACT_EMAIL } from "@/constants/common";
import { PARTNER_OPPORTUNITIES, PARTNERSHIP_DATA as data } from "@/constants/LandingPanel";

const cards = [
  ...PARTNER_OPPORTUNITIES,
  { icon: Mail, title: "Email", detail: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
];

export function PartnershipSection() {
  return (
    <section className="min-w-0 lg:pt-4">
      <TimelineContent as="h1" className="text-3xl font-bold tracking-tight motion-reduce:transition-none sm:text-4xl">
        {data.titleLead} <span className="whitespace-nowrap text-brand-heading">{data.titleAccent}</span>
      </TimelineContent>
      <TimelineContent as="p" animationNum={1} className="mt-4 max-w-md leading-relaxed text-body motion-reduce:transition-none">
        {data.description}
      </TimelineContent>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {cards.map((card, index) => {
          const { icon: Icon, title, detail } = card;
          return (
            <TimelineContent
              as="li"
              key={title}
              animationNum={index + 2}
              rootMargin="0px 0px -48px"
              className="motion-reduce:transition-none"
            >
              <div className="group bc-panel relative flex h-full items-center gap-4 px-4 py-5 transition-colors hover:border-brand focus-within:border-brand">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-line/70 transition-colors group-hover:bg-brand group-focus-within:bg-brand">
                  <Icon size={20} aria-hidden />
                </span>
                <div className="min-w-0">
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.15em] text-body">{title}</h2>
                  <p className="mt-1 text-sm font-semibold leading-relaxed">
                    {"href" in card ? (
                      <a href={card.href} className="break-words after:absolute after:inset-0 after:rounded-panel">
                        {detail}
                      </a>
                    ) : detail}
                  </p>
                </div>
              </div>
            </TimelineContent>
          );
        })}
      </ul>
    </section>
  );
}
