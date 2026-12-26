import { getCardClassName } from "@/components/Card/Card";
import TimelineContent from "@/components/TimelineContent/TimelineContent";
import { CONTACT_DETAILS, CONTACT_DETAILS_DATA as data } from "@/content/LandingPanel/Contact/contactDetails";

export default function ContactDetailsSection() {
  return (
    <section className="lg:pt-4">
      <TimelineContent as="h2" animationNum={1} className="motion-reduce:transition-none text-h2 font-bold tracking-tight">
        {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
      </TimelineContent>
      <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {CONTACT_DETAILS.map(({ icon: Icon, label, value, href }, index) => (
          <TimelineContent
            key={label}
            animationNum={index + 2}
            rootMargin="0px 0px -48px"
            className={getCardClassName({
              className: `group relative py-5 pr-4 pl-20 motion-reduce:transition-none ${href ? "hover:border-brand hover:delay-0!" : ""}`,
            })}
          >
            <dt className="text-small font-bold uppercase tracking-[0.15em] text-body">
              <span className={`absolute top-1/2 left-4 grid size-12 -translate-y-1/2 place-items-center rounded-xl bg-line/70 ${href ? "transition-colors group-hover:bg-brand" : ""}`}>
                <Icon size={20} aria-hidden="true" />
              </span>
              {label}
            </dt>
            <dd className="mt-1 text-copy font-semibold leading-relaxed">
              {href ? <a className="after:absolute after:inset-0 after:rounded-panel" href={href}>{value}</a> : value}
            </dd>
          </TimelineContent>
        ))}
      </dl>
    </section>
  );
}
