import Image from "next/image";
import type { ABOUT_STORIES } from "@/content/LandingPanel/About/vision";

interface VisionSectionProps {
  data: (typeof ABOUT_STORIES)[number];
  imageRight: boolean;
}

export function VisionSection({ data, imageRight }: VisionSectionProps) {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
      <div
        className={`relative aspect-video overflow-hidden rounded-panel lg:aspect-square ${imageRight ? "order-last" : ""}`}
      >
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className={`object-cover transition-transform duration-700 motion-safe:hover:scale-105 ${"imagePosition" in data ? data.imagePosition : ""}`}
        />
      </div>
      <div>
        <p className="flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-brand-ink uppercase">
          {data.label} <span className="h-px w-12 bg-brand" />
        </p>
        <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">{data.title}</h2>
        <div className="mt-6 space-y-5 leading-relaxed text-body sm:text-lg">
          <p>{data.intro}</p>
          <p>{data.description}</p>
        </div>
        <p className="mt-8 border-l-4 border-brand pl-5 text-xl font-semibold tracking-tight sm:text-2xl">
          {data.goal}
        </p>
      </div>
    </section>
  );
}
