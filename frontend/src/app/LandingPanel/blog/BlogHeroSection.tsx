import Container from "@/components/Container/Container";
import TimelineContent from "@/components/TimelineContent/TimelineContent";
import { BLOG_HERO_DATA as data } from "@/content/LandingPanel/Blog/blogHero";

export default function BlogHeroSection() {
  return (
    <Container as="header" className="pt-12 pb-10 text-center sm:pt-16 lg:pt-20 lg:pb-14">
      <TimelineContent as="h1" className="motion-reduce:transition-none text-balance text-title font-bold tracking-tight">
        {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
      </TimelineContent>
      <TimelineContent as="p" animationNum={1} className="mx-auto mt-4 max-w-xl text-balance leading-relaxed text-body motion-reduce:transition-none text-description">
        {data.subtitle}
      </TimelineContent>
    </Container>
  );
}
