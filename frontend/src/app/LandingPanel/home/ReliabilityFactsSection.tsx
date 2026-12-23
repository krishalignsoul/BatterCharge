import { RevealOnScroll } from "@/components/RevealOnScroll/RevealOnScroll";
import StatsBand from "@/components/StatsBand/StatsBand";
import { IMPACT_DATA } from "@/content/LandingPanel/Home/archived";
import { reliabilityFacts } from "@/content/LandingPanel/Home/reliabilityFacts";

export function ReliabilityFactsSection() {
  return (
    <section
      id="facts"
      className="relative overflow-hidden border-t border-line bg-transparent py-20 sm:py-28"
    >
      <RevealOnScroll className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-ink">
            {reliabilityFacts.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl">
            <span className="font-bold text-brand-heading">
              {reliabilityFacts.titleAccent}
            </span>
            {reliabilityFacts.titleRest}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-body/85 sm:text-base">
            {reliabilityFacts.subtitle}
          </p>
        </div>

        <div className="mt-10">
          <StatsBand stats={reliabilityFacts.stats} layout="divided" />
        </div>
        <details className="mt-8 text-center">
          <summary className="cursor-pointer text-sm font-semibold text-brand-ink">{IMPACT_DATA.headline}</summary>
          <p className="mx-auto mt-3 max-w-xl text-sm text-body">{IMPACT_DATA.subtitle}</p>
          <dl className="mt-5 flex flex-wrap justify-center gap-6 sm:gap-12">
            {IMPACT_DATA.stats.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-xs text-body">{label}</dt>
                <dd className="text-2xl font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </details>
      </RevealOnScroll>
    </section>
  );
}
