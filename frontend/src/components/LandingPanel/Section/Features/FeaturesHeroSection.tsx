import { AppPreview } from "../AppPreview";
import Link from "next/link";
import { LANDING_ROUTES } from "@/constants/routes";
import { ArrowRight } from "lucide-react";
import { FEATURES_HERO_DATA as data } from "@/constants";

export function FeaturesHeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-y-[9%] right-0 -z-10 hidden w-[78%] rounded-l-full bg-lime-wash lg:block" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[42%_1fr] lg:py-20">
        <div className="relative flex items-center justify-center max-lg:order-last max-lg:h-80">
          <div aria-hidden="true" className="absolute aspect-square w-[min(85%,300px)] lg:w-[min(95%,410px)] rounded-full border border-brand/30 bg-brand/10 outline-1 outline-offset-[22px] outline-brand/15" />
          <div className="-rotate-[18deg] motion-safe:animate-[fadeUp_650ms_ease-out] max-lg:scale-[0.65]">
            <AppPreview stepIndex={0} />
          </div>
        </div>
        <div className="max-lg:text-center">
          <h1 className="text-[clamp(2.15rem,4.6vw,4.25rem)] leading-[1.1] font-bold tracking-[-0.045em]">
            {data.find} <span className="text-brand-heading">{data.charger}</span><br />
            {data.reserve} <span className="text-brand-heading">{data.slot}</span><br />
            {data.track} <span className="text-brand-heading">{data.charge}</span>
          </h1>
          <Link href={LANDING_ROUTES.FIND_NEAR_BY} className="mt-8 inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background hover:bg-body">
            {data.button} <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
