"use client";

import { Star } from "lucide-react";
import { useRef } from "react";
import { TimelineContent } from "@/components/common/TimelineContent";
import { REVIEWS_DATA } from "@/constants/LandingPanel";

function StarRow({ light = false }: { light?: boolean }) {
  return (
    <div className="mb-2 flex items-center gap-0.5 sm:mb-3 sm:gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
            light
              ? "fill-background text-background"
              : "fill-brand text-brand"
          }`}
        />
      ))}
    </div>
  );
}

export function ClientFeedback() {
  const testimonialRef = useRef<HTMLDivElement>(null);
  const reviews = REVIEWS_DATA.items;

  return (
    <section
      id="reviews"
      ref={testimonialRef}
      className="relative border-t border-line bg-transparent py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-8">
        {/* Header */}
        <article className="mx-auto max-w-2xl space-y-3 text-center">
          <TimelineContent
            as="h2"
            animationNum={0}
            timelineRef={testimonialRef}
            className="text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-5xl"
          >
            Loved by{" "}
            <span className="font-bold text-brand-heading">
              EV Drivers
            </span>
          </TimelineContent>

          <TimelineContent
            as="div"
            animationNum={1}
            timelineRef={testimonialRef}
            className="flex justify-center"
          >
            <p className="text-xs font-semibold text-body sm:text-sm">
              {REVIEWS_DATA.badgeText}
            </p>
          </TimelineContent>
        </article>

        {/* 3-Column Asymmetric Bento Grid (2-column compact cards on mobile) */}
        <div className="mt-10 grid w-full gap-2.5 sm:mt-12 sm:gap-3 lg:grid-cols-3">
          {/* Left Column: Tall Sage Card + Short Green Card */}
          <div className="grid auto-rows-fr grid-cols-2 gap-2.5 sm:gap-3 lg:auto-rows-auto lg:grid-cols-1 lg:grid-rows-[1fr_auto]">
            <TimelineContent
              animationNum={0}
              timelineRef={testimonialRef}
              className="relative flex flex-col justify-between overflow-hidden bc-panel rounded-[18px] p-3.5 text-foreground sm:rounded-panel sm:p-6 lg:pt-16"
            >
              <div className="pointer-events-none absolute inset-0 bg-grid-lines [mask-image:radial-gradient(ellipse_80%_55%_at_50%_0%,currentColor_70%,transparent_110%)]" />
              <article className="relative z-10 flex h-full flex-col justify-between lg:mt-auto lg:block lg:h-auto">
                <div>
                  <StarRow />
                  <p className="text-xs leading-relaxed text-body sm:text-base">
                    &ldquo;{reviews[0].quote}&rdquo;
                  </p>
                </div>
                <div className="flex items-end justify-between gap-2 pt-3.5 sm:items-center sm:pt-6">
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-foreground sm:text-base lg:text-lg">
                      {reviews[0].name}
                    </h3>
                    <p className="text-[10px] leading-snug text-body/80 sm:text-xs">
                      {reviews[0].vehicleAndCity}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-foreground text-[10px] font-bold text-brand sm:h-12 sm:w-12 sm:rounded-xl sm:text-sm">
                    {reviews[0].initials}
                  </span>
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              animationNum={1}
              timelineRef={testimonialRef}
              className="relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-brand-ink bg-brand-ink p-3.5 text-background sm:rounded-panel sm:p-6"
            >
              <article className="flex h-full flex-col justify-between lg:mt-auto lg:block lg:h-auto">
                <div>
                  <StarRow light />
                  <p className="text-xs leading-relaxed sm:text-sm">
                    &ldquo;{reviews[1].quote}&rdquo;
                  </p>
                </div>
                <div className="flex items-end justify-between gap-2 pt-3.5 sm:items-center sm:pt-5">
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold sm:text-base lg:text-lg">
                      {reviews[1].name}
                    </h3>
                    <p className="text-[10px] leading-snug text-background/85 sm:text-xs">
                      {reviews[1].vehicleAndCity}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-foreground text-[10px] font-bold text-background sm:h-12 sm:w-12 sm:rounded-xl sm:text-sm">
                    {reviews[1].initials}
                  </span>
                </div>
              </article>
            </TimelineContent>
          </div>

          {/* Center Column: 2 Dark Navy Cards */}
          <div className="grid auto-rows-fr grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-1">
            {[reviews[2], reviews[3]].map((item, idx) => (
              <TimelineContent
                key={item.name}
                animationNum={idx + 2}
                timelineRef={testimonialRef}
                className="relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-foreground bg-foreground p-3.5 text-background sm:rounded-panel sm:p-6"
              >
                <article className="flex h-full flex-col justify-between lg:mt-auto lg:block lg:h-auto">
                  <div>
                    <StarRow />
                    <p className="text-xs leading-relaxed text-line sm:text-sm">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-end justify-between gap-2 pt-3.5 sm:pt-5">
                    <div className="min-w-0">
                      <h3 className="text-xs font-bold text-background sm:text-base lg:text-lg">
                        {item.name}
                      </h3>
                      <p className="text-[10px] leading-snug text-line/75 sm:text-xs">
                        {item.vehicleAndCity}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-body text-[10px] font-bold text-brand sm:h-11 sm:w-11 sm:rounded-xl sm:text-xs">
                      {item.initials}
                    </span>
                  </div>
                </article>
              </TimelineContent>
            ))}
          </div>

          {/* Right Column: Short Green Card + Tall Sage Card */}
          <div className="grid auto-rows-fr grid-cols-2 gap-2.5 sm:gap-3 lg:auto-rows-auto lg:grid-cols-1 lg:grid-rows-[auto_1fr]">
            <TimelineContent
              animationNum={4}
              timelineRef={testimonialRef}
              className="relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-brand-ink bg-brand-ink p-3.5 text-background sm:rounded-panel sm:p-6"
            >
              <article className="flex h-full flex-col justify-between lg:mt-auto lg:block lg:h-auto">
                <div>
                  <StarRow light />
                  <p className="text-xs leading-relaxed sm:text-sm">
                    &ldquo;{reviews[4].quote}&rdquo;
                  </p>
                </div>
                <div className="flex items-end justify-between gap-2 pt-3.5 sm:items-center sm:pt-5">
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold sm:text-base lg:text-lg">
                      {reviews[4].name}
                    </h3>
                    <p className="text-[10px] leading-snug text-background/85 sm:text-xs">
                      {reviews[4].vehicleAndCity}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-foreground text-[10px] font-bold text-background sm:h-12 sm:w-12 sm:rounded-xl sm:text-sm">
                    {reviews[4].initials}
                  </span>
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              animationNum={5}
              timelineRef={testimonialRef}
              className="relative flex flex-col justify-between overflow-hidden bc-panel rounded-[18px] p-3.5 text-foreground sm:rounded-panel sm:p-6 lg:pt-16"
            >
              <div className="pointer-events-none absolute inset-0 bg-grid-lines [mask-image:radial-gradient(ellipse_80%_55%_at_50%_0%,currentColor_70%,transparent_110%)]" />
              <article className="relative z-10 flex h-full flex-col justify-between lg:mt-auto lg:block lg:h-auto">
                <div>
                  <StarRow />
                  <p className="text-xs leading-relaxed text-body sm:text-base">
                    &ldquo;{reviews[5].quote}&rdquo;
                  </p>
                </div>
                <div className="flex items-end justify-between gap-2 pt-3.5 sm:items-center sm:pt-6">
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-foreground sm:text-base lg:text-lg">
                      {reviews[5].name}
                    </h3>
                    <p className="text-[10px] leading-snug text-body/80 sm:text-xs">
                      {reviews[5].vehicleAndCity}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-foreground text-[10px] font-bold text-brand sm:h-12 sm:w-12 sm:rounded-xl sm:text-sm">
                    {reviews[5].initials}
                  </span>
                </div>
              </article>
            </TimelineContent>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ClientFeedback;
