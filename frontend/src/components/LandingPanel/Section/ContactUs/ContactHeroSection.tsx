import Image from "next/image";
import { CONTACT_HERO_DATA as data } from "@/constants/LandingPanel";

export function ContactHeroSection() {
  return (
    <section aria-labelledby="contact-heading" className="relative isolate col-span-full overflow-hidden rounded-panel px-6 py-12 sm:p-12 lg:p-20">
      <Image
        src={data.image}
        alt=""
        fill
        preload
        sizes="(min-width: 1280px) 1216px, 100vw"
        className="-z-20 object-cover object-[35%_center] sm:object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/85 to-transparent sm:via-background/50 lg:hidden" />
      <div className="max-w-sm sm:max-w-[56%] lg:max-w-md">
        <h1 id="contact-heading" className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
          {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
        </h1>
        <p className="mt-5 leading-relaxed text-body sm:text-lg">
          {data.subtitle}
        </p>
        <a href="#contact-form" className="mt-7 inline-flex items-center rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background hover:bg-body">
          {data.button}
        </a>
      </div>
    </section>
  );
}
