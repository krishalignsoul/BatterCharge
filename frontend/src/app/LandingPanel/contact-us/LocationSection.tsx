import { TimelineContent } from "@/components/TimelineContent/TimelineContent";
import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/landingpanel/site.config";
import { OFFICE_MAP } from "@/content/LandingPanel/Contact/contactDetails";
import { CONTACT_LOCATION_DATA as data } from "@/content/LandingPanel/Contact/location";

export function LocationSection() {
  return (
    <section aria-labelledby="location-heading" className="col-span-full min-w-0">
      <TimelineContent rootMargin="0px 0px -48px" className="mb-7 flex flex-wrap items-end justify-between gap-5 motion-reduce:transition-none sm:mb-10">
        <div>
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.15em] text-body">
            <span className="h-px w-10 bg-brand" />
            {data.label}
          </p>
          <h2 id="location-heading" className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            {data.titleLead} <span className="text-brand-heading">{data.city}</span>
          </h2>
        </div>
        <a
          href={OFFICE_MAP.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-full border border-foreground/20 bg-background px-6 py-3 text-sm font-semibold transition-colors hover:border-brand hover:bg-line/50"
        >
          {data.button}
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      </TimelineContent>
      <TimelineContent animationNum={1} rootMargin="0px 0px -64px" className="motion-reduce:transition-none">
        <iframe
          title={`${siteConfig.name} ${data.office}`}
          src={OFFICE_MAP.embedUrl}
          className="block h-[clamp(340px,40vw,550px)] w-full rounded-panel border border-line bg-mint"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </TimelineContent>
    </section>
  );
}
