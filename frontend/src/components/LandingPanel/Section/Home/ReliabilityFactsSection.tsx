import { RevealOnScroll } from "@/components/common";
import { RELIABILITY_FACTS_DATA } from "@/constants";

export function ReliabilityFactsSection() {
  return (
    <section
      id="facts"
      className="relative overflow-hidden border-t border-[#101F2B]/10 bg-transparent py-20 sm:py-28"
    >
      
      <RevealOnScroll className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="max-w-xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#77B028]">
            {RELIABILITY_FACTS_DATA.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-[#101F2B] sm:text-4xl">
            <span className="font-serif italic font-normal text-[#77B028]">
              {RELIABILITY_FACTS_DATA.titleAccent}
            </span>
            {RELIABILITY_FACTS_DATA.titleRest}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#263D47]/85 sm:text-base">
            {RELIABILITY_FACTS_DATA.subtitle}
          </p>
        </div>

        {/* 3x2 Facts Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RELIABILITY_FACTS_DATA.facts.map((fact) => (
            <div
              key={`${fact.lead}-${fact.italicSuffix ?? ""}`}
              className="rounded-xl border border-[#101F2B]/8 bg-[#DCE7E3]/45 p-7 transition-colors duration-200 hover:border-[#77B028]/50 sm:p-8"
            >
              <p className="text-3xl font-bold tracking-tight text-[#77B028] sm:text-4xl">
                {fact.lead}
                {fact.italicSuffix ? (
                  <span className="ml-2 font-serif italic font-normal">
                    {fact.italicSuffix}
                  </span>
                ) : null}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#263D47]/85">
                {fact.description}
              </p>
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
