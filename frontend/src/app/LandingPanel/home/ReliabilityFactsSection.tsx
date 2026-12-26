import { getContainerClassName } from "@/components/Container/Container";
import RevealOnScroll from "@/components/RevealOnScroll/RevealOnScroll";
import StatsBand from "@/components/StatsBand/StatsBand";
import { reliabilityFacts } from "@/content/LandingPanel/Home/reliabilityFacts";

export default function ReliabilityFactsSection() {
  return (
    <section
      id="facts"
      className="relative overflow-hidden border-t border-line bg-transparent py-20 sm:py-28"
    >
      <RevealOnScroll className={getContainerClassName({ className: "relative z-10" })}>
        <div className="mx-auto max-w-xl text-center">
          <p className="text-small font-bold uppercase tracking-[0.14em] text-brand-ink">
            {reliabilityFacts.eyebrow}
          </p>
          <h2 className="mt-2 text-h2 font-bold tracking-[-0.025em] text-foreground">
            <span className="font-bold text-brand-heading">
              {reliabilityFacts.titleAccent}
            </span>
            {reliabilityFacts.titleRest}
          </h2>
          <p className="mt-3 text-paragraph leading-relaxed text-body/85">
            {reliabilityFacts.subtitle}
          </p>
        </div>

        <div className="mt-10">
          <StatsBand stats={reliabilityFacts.stats} layout="divided" />
        </div>
      </RevealOnScroll>
    </section>
  );
}
