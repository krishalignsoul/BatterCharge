import Image from "next/image";
import Container from "@/components/Container/Container";
import type { ABOUT_STORIES } from "@/content/LandingPanel/About/vision";

interface VisionSectionProps {
  data: (typeof ABOUT_STORIES)[number];
  imageRight: boolean;
}

export default function VisionSection({ data, imageRight }: VisionSectionProps) {
  return (
    <Container as="section" className="grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-28">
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
        <p className="flex items-center gap-3 text-caption font-bold tracking-[0.18em] text-brand-ink uppercase">
          {data.label} <span className="h-px w-12 bg-brand" />
        </p>
        <h2 className="mt-5 text-h1 max-sm:text-title font-bold tracking-tight">{data.title}</h2>
        <div className="mt-6 space-y-5 leading-relaxed text-body text-description">
          <p>{data.intro}</p>
          <p>{data.description}</p>
        </div>
        <p className="mt-8 border-l-4 border-brand pl-5 text-h4 font-semibold tracking-tight">
          {data.goal}
        </p>
      </div>
    </Container>
  );
}
