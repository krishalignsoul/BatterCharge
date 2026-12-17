import { RevealOnScroll } from "@/components/common/RevealOnScroll";
import StatsBand from "@/components/common/StatsBand";
import { RELIABILITY_FACTS_DATA } from "@/constants/LandingPanel";

export function ReliabilityFactsSection() {
  return (
    <section
      id="facts"
      className="relative overflow-hidden border-t border-line bg-transparent py-20 sm:py-28"
    >
      <RevealOnScroll className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-ink">
            {RELIABILITY_FACTS_DATA.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl">
            <span className="font-bold text-brand-heading">
              {RELIABILITY_FACTS_DATA.titleAccent}
            </span>
            {RELIABILITY_FACTS_DATA.titleRest}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-body/85 sm:text-base">
            {RELIABILITY_FACTS_DATA.subtitle}
          </p>
        </div>

        <div className="mt-10">
          <StatsBand stats={RELIABILITY_FACTS_DATA.stats} layout="divided" />
        </div>
      </RevealOnScroll>
    </section>
  );
}
