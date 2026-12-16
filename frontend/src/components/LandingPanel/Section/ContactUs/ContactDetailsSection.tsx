import { CONTACT_DETAILS, CONTACT_DETAILS_DATA as data } from "@/constants/LandingPanel";

export function ContactDetailsSection() {
  return (
    <section className="lg:pt-4">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
      </h2>
      <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {CONTACT_DETAILS.map(({ icon: Icon, label, value, href }) => (
          <div key={label} className={`group relative bc-panel py-5 pr-4 pl-20 ${href ? "transition-colors hover:border-brand" : ""}`}>
            <dt className="text-[11px] font-bold uppercase tracking-[0.15em] text-body">
              <span className={`absolute top-1/2 left-4 grid size-12 -translate-y-1/2 place-items-center rounded-xl bg-line/70 ${href ? "transition-colors group-hover:bg-brand" : ""}`}>
                <Icon size={20} aria-hidden="true" />
              </span>
              {label}
            </dt>
            <dd className="mt-1 text-sm font-semibold leading-relaxed">
              {href ? <a className="after:absolute after:inset-0 after:rounded-panel" href={href}>{value}</a> : value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
