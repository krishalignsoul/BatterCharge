import Image from "next/image";
import Container from "@/components/Container/Container";
import { ABOUT_HERO_DATA as data } from "@/content/LandingPanel/About/aboutHero";

export default function AboutHeroSection() {
  return (
    <Container as="section" className="pt-14 pb-8 text-center lg:pt-24 lg:pb-12">
      <h1 className="text-hero font-bold tracking-tight">
        {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
      </h1>
      <p className="mx-auto mt-5 max-w-xl leading-relaxed text-body text-description">
        {data.subtitle}
      </p>
      <Image
        className="mt-10 h-auto w-full rounded-panel bg-mint object-cover shadow-panel md:mt-16 md:aspect-[21/9]"
        src={data.image}
        alt={data.imageAlt}
        width={1914}
        height={822}
        sizes="(min-width: 1280px) 1216px, 100vw"
        preload
      />
    </Container>
  );
}
