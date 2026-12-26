import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Button from "@/components/Button/Button";
import { hero } from "@/content/LandingPanel/Home/hero";

export default function HeroSection() {
  return (
    <section aria-label={hero.sectionLabel} className="relative overflow-hidden bg-transparent">
      <div className="mx-auto grid h-[calc(100dvh-4rem-1px)] min-h-min max-w-7xl grid-rows-[auto_minmax(8rem,1fr)] items-center gap-4 px-4 py-[3dvh] min-[35rem]:grid-cols-[7fr_5fr] min-[35rem]:grid-rows-[auto] md:px-8 lg:gap-12">
        {/* Left: Content Header */}
        <div className="relative z-20">
          <h1 className="text-[clamp(1.5rem,7.9vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-foreground min-[35rem]:text-[min(4.7vw,var(--font-size-title))]">
            {hero.titleLead}{" "}
            <span className="text-brand-heading">
              {hero.titleAccent}
            </span>
          </h1>

          <p className="mt-[min(2.4dvh,1.25rem)] max-w-xl text-description leading-relaxed text-body/85 sm:max-lg:text-paragraph [@media(max-height:400px)]:text-copy">
            {hero.subtitle}
          </p>

          <div className="mt-[min(3.85dvh,2rem)] flex flex-wrap items-center gap-2 md:gap-3.5 max-md:[&>a]:px-3!">
            <Button href={hero.primaryCtaHref}>
              {hero.primaryCtaLabel} <ArrowRight size={16} aria-hidden />
            </Button>

            <Link
              href={hero.secondaryCtaHref}
              className="inline-flex items-center rounded-full border border-foreground/20 bg-background px-6 py-3.5 text-button font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand-ink"
            >
              {hero.secondaryCtaLabel}
            </Link>
          </div>
        </div>

        {/* Right: EV Charger Only */}
        <div className="relative flex items-center justify-center self-stretch [container-type:size]">
          <div className="relative w-full max-w-[min(66.75cqh,390px)] sm:max-w-[min(66.75cqh,46.7dvh,390px)]">
            {/* Trace the cabinet roof and base to hide the lifting hooks and floor shadow. */}
            <Image
              src={hero.chargerImageSrc}
              alt={hero.chargerImageAlt}
              width={534}
              height={800}
              priority
              className="relative z-10 mx-auto h-auto w-full object-contain"
              style={{
                clipPath: "polygon(0 6.375%, 49% 3.125%, 51% 3.125%, 100% 9.375%, 100% 93%, 76.6% 93%, 76.6% 94.5%, 53% 97.6%, 50% 97.75%, 10.3% 95.9%, 10.3% 93%, 0 93%)",
              }}
            />
            {/* Cabinet Bezel Occluder (z-[17]): hides wire start behind upper-left cabinet edge */}
            <Image
              src={hero.chargerImageSrc}
              alt=""
              aria-hidden="true"
              width={534}
              height={800}
              priority
              style={{ clipPath: "inset(19% 84% 69% 10.25%)" }}
              className="pointer-events-none absolute inset-0 z-[17] mx-auto h-auto w-full object-contain"
            />
            {/* Localized Socket Recess & Contact Shadow (fades out as gun detaches) */}
            <span
              aria-hidden="true"
              data-charging-layer="docked-shadow"
              className="pointer-events-none absolute left-[15.4%] top-[55.0%] z-[17] h-[5.5%] w-[6.5%] rounded-full bg-black/15 blur-[2px]"
            />
            <Image
              src={hero.dockedGunSrc}
              alt=""
              aria-hidden="true"
              data-charging-layer="docked-gun"
              width={1024}
              height={1024}
              priority
              className="pointer-events-none absolute left-[6.6%] top-[51.9%] z-[18] aspect-square w-[21%] object-contain brightness-[1.08] contrast-[0.94] saturate-[0.15] drop-shadow-[0_3px_6px_rgba(0,0,0,0.18)]"
            />
            {/* Cable bend just outside the upper-left cabinet edge */}
            <div
              id="station-cable-anchor"
              data-cable-anchor=""
              data-charging-anchor="station-cable"
              aria-hidden="true"
              className="pointer-events-none absolute left-[6.5%] top-[27%] z-20 h-2 w-2 -translate-x-1/2 -translate-y-1/2"
            />
            {/* Docked Gun Cable Boot Anchor (0% resting cable endpoint) */}
            <span
              data-charging-anchor="docked-cable"
              aria-hidden="true"
              className="pointer-events-none absolute left-[13.6%] top-[61.4%] z-20 h-2 w-2 -translate-x-1/2 -translate-y-1/2"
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
