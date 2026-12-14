import Image from "next/image";
import { Globe2, MapPin, Zap } from "lucide-react";
import { RevealOnScroll } from "@/components/common";
import { IMPACT_DATA } from "@/constants";

const STAT_ICONS = [MapPin, Globe2, Zap] as const;

export function BrandImpactStats() {
  return (
    <section className="relative overflow-hidden border-t border-[#101F2B]/10 bg-transparent py-20 sm:py-28">
      <RevealOnScroll className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[200px_1fr] xl:grid-cols-[220px_1fr] xl:gap-12">
          {/* Isolated EV Charger Pedestal */}
          <div className="relative mx-auto flex w-40 items-end justify-center sm:w-44 lg:w-full">
            <div className="relative w-full">
              <Image
                src="/images/impact-charger.png"
                alt="BatterCharge EV fast-charging pedestal"
                width={481}
                height={967}
                className="relative z-10 mx-auto h-auto w-full max-w-[220px] object-contain drop-shadow-[0_20px_32px_rgba(16,31,43,0.16)]"
              />
            </div>
          </div>

          {/* Headline + Stats Bar */}
          <div>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-balance text-3xl font-bold tracking-[-0.025em] text-[#101F2B] sm:text-5xl">
                Faster charging
                <br className="hidden sm:inline" /> for every{" "}
                <span className="text-[#77B028]">EV driver</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#263D47]/80 sm:text-base">
                {IMPACT_DATA.subtitle}
              </p>
            </div>

            {/* Bottom Elevated Dark Stats Bar */}
            <div className="mt-10 grid divide-y divide-[#DCE7E3]/10 rounded-2xl border border-[#101F2B]/15 bg-[#101F2B] shadow-[0_18px_44px_rgba(16,31,43,0.14)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {IMPACT_DATA.stats.map((stat, idx) => {
                const Icon = STAT_ICONS[idx] ?? Zap;
                return (
                  <div
                    key={stat.label}
                    className="flex items-center justify-center gap-4 px-5 py-7 sm:py-8"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#77B028]/25 bg-[#77B028]/15 text-[#77B028]">
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <div>
                      <p className="text-2xl font-bold tracking-tight text-[#F7F9F5] sm:text-3xl">
                        {stat.value}
                      </p>
                      <p className="text-xs font-medium text-[#DCE7E3]/75">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
