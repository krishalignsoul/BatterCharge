import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HERO_SECTION_DATA, LANDING_ROUTES } from "@/constants";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-transparent py-16 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
        {/* Left: Content Header */}
        <div className="relative z-20 lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#101F2B]/15 bg-[#DCE7E3]/55 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#101F2B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#77B028]" />
            {HERO_SECTION_DATA.badge}
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#101F2B] sm:text-5xl lg:text-6xl">
            {HERO_SECTION_DATA.titleLead}{" "}
            <span className="text-[#77B028]">
              {HERO_SECTION_DATA.titleAccent}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#263D47]/85 sm:text-lg">
            {HERO_SECTION_DATA.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={LANDING_ROUTES.HOW_IT_WORKS}
              className="group inline-flex items-center gap-2 rounded-full bg-[#101F2B] px-6 py-3.5 text-xs font-semibold text-[#F7F9F5] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#263D47] sm:text-sm"
            >
              {HERO_SECTION_DATA.primaryCtaLabel}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="#cta"
              className="inline-flex items-center rounded-full border border-[#101F2B]/20 bg-[#F7F9F5] px-6 py-3.5 text-xs font-semibold text-[#101F2B] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#77B028] hover:text-[#77B028] sm:text-sm"
            >
              {HERO_SECTION_DATA.secondaryCtaLabel}
            </Link>
          </div>

          <p className="mt-6 text-xs font-medium text-[#263D47]/70">
            {HERO_SECTION_DATA.networksNote}
          </p>
        </div>

        {/* Right: EV Charger Only */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div className="relative z-10 w-full max-w-[340px] sm:max-w-[390px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 left-1/2 h-7 w-[82%] -translate-x-1/2 rounded-full bg-[#101F2B]/20 blur-lg"
            />
            <Image
              src={HERO_SECTION_DATA.chargerImageSrc}
              alt={HERO_SECTION_DATA.chargerImageAlt}
              width={534}
              height={800}
              priority
              className="relative z-10 mx-auto h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(16,31,43,0.16)]"
            />
            {/* Cabinet Bezel Occluder (z-[17]): hides wire start behind upper-left cabinet edge */}
            <Image
              src={HERO_SECTION_DATA.chargerImageSrc}
              alt=""
              aria-hidden="true"
              width={534}
              height={800}
              priority
              style={{ clipPath: "inset(21% 88% 71% 9.8%)" }}
              className="pointer-events-none absolute inset-0 z-[17] mx-auto h-auto w-full object-contain"
            />
            {/* Localized Socket Recess & Contact Shadow (fades out as gun detaches) */}
            <span
              aria-hidden="true"
              data-charging-layer="docked-shadow"
              className="pointer-events-none absolute left-[14.2%] top-[54.2%] z-[17] h-[7.8%] w-[8.6%] rounded-full bg-[#0C0E10]/95 blur-[1.5px]"
            />
            {/* Visual State 1: Docked Left Gun (matches right-side gun at 0% scroll) */}
            <Image
              src="/images/docked-gun.png"
              alt=""
              aria-hidden="true"
              data-charging-layer="docked-gun"
              width={1024}
              height={1024}
              priority
              className="pointer-events-none absolute left-[7.2%] top-[52.8%] z-[18] aspect-square w-[19%] object-contain brightness-[0.9] contrast-[1.06] drop-shadow-[0_6px_10px_rgba(0,0,0,0.55)]"
            />
            {/* Anchor 1 (tweakable): Cable Exit Behind Upper-Left Cabinet Edge */}
            <div
              id="station-cable-anchor"
              data-cable-anchor=""
              data-charging-anchor="station-cable"
              aria-hidden="true"
              className="pointer-events-none absolute left-[11.2%] top-[24.5%] z-20 h-2 w-2 -translate-x-1/2 -translate-y-1/2"
            />
            {/* Docked Gun Cable Boot Anchor (0% resting cable endpoint) */}
            <span
              data-charging-anchor="docked-cable"
              aria-hidden="true"
              className="pointer-events-none absolute left-[13.1%] top-[61.4%] z-20 h-2 w-2 -translate-x-1/2 -translate-y-1/2"
            />
            {/* Anchor 2 (tweakable): Left Gun Socket Docked Position */}
            <div
              data-charging-anchor="gun-holster"
              aria-hidden="true"
              className="pointer-events-none absolute left-[22.8%] top-[58.5%] z-20 h-2 w-2 -translate-x-1/2 -translate-y-1/2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
