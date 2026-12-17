import { ABOUT_HERO_DATA as data } from "@/constants/LandingPanel";

export function AboutHeroSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14 pb-8 text-center sm:px-8 lg:pt-24 lg:pb-12">
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
        {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
      </h1>
      <p className="mx-auto mt-5 max-w-xl leading-relaxed text-body sm:text-lg">
        {data.subtitle}
      </p>
      <video
        className="mt-10 aspect-video w-full rounded-panel bg-mint object-cover shadow-panel md:mt-16 md:aspect-[21/9]"
        aria-label={data.videoLabel}
        poster={data.poster}
        src={data.video}
        controls
        muted
        playsInline
        preload="none"
      />
    </section>
  );
}
