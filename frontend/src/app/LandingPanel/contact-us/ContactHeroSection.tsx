import TimelineContent from "@/components/TimelineContent/TimelineContent";
import { CONTACT_HERO_DATA as data } from "@/content/LandingPanel/Contact/contactHero";

export default function ContactHeroSection() {
  return (
    <header className="col-span-full text-center lg:-mb-6 xl:-mb-12">
      <TimelineContent as="h1" className="motion-reduce:transition-none text-balance text-title font-bold tracking-tight">
        {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
      </TimelineContent>
      <TimelineContent as="p" animationNum={1} className="mt-4 text-balance leading-relaxed text-body motion-reduce:transition-none text-description">
        {data.subtitle}
      </TimelineContent>
    </header>
  );
}
