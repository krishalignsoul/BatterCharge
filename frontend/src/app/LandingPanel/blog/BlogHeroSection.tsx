import { TimelineContent } from "@/components/TimelineContent/TimelineContent";
import { BLOG_HERO_DATA as data } from "@/content/LandingPanel/Blog/blogHero";

export function BlogHeroSection() {
  return (
    <header className="mx-auto max-w-7xl px-4 pt-12 pb-10 text-center sm:px-8 sm:pt-16 lg:pt-20 lg:pb-14">
      <TimelineContent as="h1" className="motion-reduce:transition-none text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
      </TimelineContent>
      <TimelineContent as="p" animationNum={1} className="mx-auto mt-4 max-w-xl text-balance leading-relaxed text-body motion-reduce:transition-none sm:text-lg">
        {data.subtitle}
      </TimelineContent>
    </header>
  );
}
