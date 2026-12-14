import { RevealOnScroll } from "@/components/common";

type FactItem = {
  lead: string;
  italicSuffix?: string;
  description: string;
};

const FACTS: FactItem[] = [
  {
    lead: "5,000+",
    description:
      "charging stations across highways and cities rely on BatterCharge — giving EV drivers live port status and reliable sessions every day.",
  },
  {
    lead: "100+",
    italicSuffix: "cities",
    description:
      "connected across India — so your daily commutes and long highway drives run smoothly without juggling multiple apps.",
  },
  {
    lead: "99.4%",
    description:
      "live connector accuracy verified in real time — helping you avoid occupied bays, dead ports, and unexpected waiting.",
  },
  {
    lead: "6+",
    italicSuffix: "networks",
    description:
      "unified in one app — reserve guns and pay seamlessly across Tata.ev, Statiq, Jio-bp, Ather, Shell, and ChargeZone.",
  },
  {
    lead: "1M+",
    description:
      "kWh delivered across personal and fleet EVs — complete with live kW telemetry, unified wallet pay, and instant GST invoices.",
  },
  {
    lead: "30",
    italicSuffix: "seconds",
    description:
      "from plugging in to live charging — reserve your exact gun ahead of arrival or scan the station QR to start immediately.",
  },
];

export function ReliabilityFactsSection() {
  return (
    <section
      id="facts"
      className="relative overflow-hidden border-t border-[#101F2B]/10 bg-transparent py-20 sm:py-28"
    >
      {/* Subtle Diagonal Theme Accent Beam */}
     
      <RevealOnScroll className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="max-w-xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#77B028]">
            BATTERCHARGE FACTS
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-[#101F2B] sm:text-4xl">
            <span className="font-serif italic font-normal text-[#77B028]">
              Reliability
            </span>
            , backed by numbers
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#263D47]/85 sm:text-base">
            India-wide in use — ensuring seamless charging, live port accuracy,
            and one unified wallet built for scale.
          </p>
        </div>

        {/* 3x2 Facts Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FACTS.map((fact) => (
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
