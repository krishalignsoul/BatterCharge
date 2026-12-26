import Card from "@/components/Card/Card";
import TimelineContent from "@/components/TimelineContent/TimelineContent";
import { PARTNER_OPPORTUNITIES, PARTNERSHIP_DATA as data } from "@/content/LandingPanel/PartnerWithUs/partnership";

export default function PartnershipSection() {
  return (
    <section className="min-w-0 lg:pt-4">
      <TimelineContent as="h1" className="text-h2 font-bold tracking-tight motion-reduce:transition-none">
        {data.titleLead} <span className="whitespace-nowrap text-brand-heading">{data.titleAccent}</span>
      </TimelineContent>
      <TimelineContent as="p" animationNum={1} className="mt-4 max-w-md leading-relaxed text-body motion-reduce:transition-none">
        {data.description}
      </TimelineContent>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {PARTNER_OPPORTUNITIES.map((card, index) => {
          const { icon: Icon, title, detail } = card;
          return (
            <TimelineContent
              as="li"
              key={title}
              animationNum={index + 2}
              rootMargin="0px 0px -48px"
              className="motion-reduce:transition-none"
            >
              <Card className="group relative flex h-full items-center gap-4 px-4 py-5 transition-colors hover:border-brand focus-within:border-brand">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-line/70 transition-colors group-hover:bg-brand group-focus-within:bg-brand">
                  <Icon size={20} aria-hidden />
                </span>
                <div className="min-w-0">
                  <h2 className="text-small font-bold uppercase tracking-[0.15em] text-body">{title}</h2>
                  <p className="mt-1 text-copy font-semibold leading-relaxed">
                    {"href" in card ? (
                      <a href={card.href} className="break-words after:absolute after:inset-0 after:rounded-panel">
                        {detail}
                      </a>
                    ) : detail}
                  </p>
                </div>
              </Card>
            </TimelineContent>
          );
        })}
      </ul>
    </section>
  );
}
