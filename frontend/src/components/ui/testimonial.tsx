"use client";

import { Star } from "lucide-react";
import { useRef } from "react";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { REVIEWS_DATA } from "@/constants";

function StarRow({ light = false }: { light?: boolean }) {
  return (
    <div className="mb-3 flex items-center gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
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
      className="relative border-t border-foreground/10 bg-transparent py-20 sm:py-28"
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

        {/* 3-Column Asymmetric Bento Grid */}
        <div className="mt-12 flex w-full flex-col gap-3 lg:grid lg:grid-cols-3">
          {/* Left Column: Tall Sage Card + Short Green Card */}
          <div className="flex h-full flex-col gap-3 md:flex-row lg:flex-col">
            <TimelineContent
              animationNum={0}
              timelineRef={testimonialRef}
              className="relative flex flex-[7] flex-col justify-between overflow-hidden bc-panel p-6 text-foreground"
            >
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(16,31,43,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,31,43,0.06)_1px,transparent_1px)] bg-[size:48px_52px] [mask-image:radial-gradient(ellipse_80%_55%_at_50%_0%,#000_70%,transparent_110%)]" />
              <article className="relative z-10 mt-auto">
                <StarRow />
                <p className="text-sm leading-relaxed text-body sm:text-base">
                  &ldquo;{reviews[0].quote}&rdquo;
                </p>
                <div className="flex items-center justify-between pt-6">
                  <div>
                    <h3 className="text-base font-bold text-foreground lg:text-lg">
                      {reviews[0].name}
                    </h3>
                    <p className="text-xs text-body/80">
                      {reviews[0].vehicleAndCity}
                    </p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-foreground text-sm font-bold text-brand">
                    {reviews[0].initials}
                  </span>
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              animationNum={1}
              timelineRef={testimonialRef}
              className="relative flex flex-[3] flex-col justify-between overflow-hidden rounded-panel border border-brand-ink bg-brand-ink p-6 text-background"
            >
              <article className="mt-auto">
                <StarRow light />
                <p className="text-sm leading-relaxed">
                  &ldquo;{reviews[1].quote}&rdquo;
                </p>
                <div className="flex items-center justify-between pt-5">
                  <div>
                    <h3 className="text-base font-bold lg:text-lg">
                      {reviews[1].name}
                    </h3>
                    <p className="text-xs text-background/85">
                      {reviews[1].vehicleAndCity}
                    </p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-foreground text-sm font-bold text-background">
                    {reviews[1].initials}
                  </span>
                </div>
              </article>
            </TimelineContent>
          </div>

          {/* Center Column: 3 Dark Navy Cards */}
          <div className="flex h-full flex-col gap-3">
            {[reviews[2], reviews[3], reviews[4]].map((item, idx) => (
              <TimelineContent
                key={item.name}
                animationNum={idx + 2}
                timelineRef={testimonialRef}
                className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-panel border border-foreground bg-foreground p-6 text-background"
              >
                <article className="mt-auto">
                  <StarRow />
                  <p className="text-sm leading-relaxed text-line">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="flex items-end justify-between pt-5">
                    <div>
                      <h3 className="text-base font-bold text-background lg:text-lg">
                        {item.name}
                      </h3>
                      <p className="text-xs text-line/75">
                        {item.vehicleAndCity}
                      </p>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-body text-xs font-bold text-brand">
                      {item.initials}
                    </span>
                  </div>
                </article>
              </TimelineContent>
            ))}
          </div>

          {/* Right Column: Short Green Card + Tall Sage Card */}
          <div className="flex h-full flex-col gap-3 md:flex-row lg:flex-col">
            <TimelineContent
              animationNum={5}
              timelineRef={testimonialRef}
              className="relative flex flex-[3] flex-col justify-between overflow-hidden rounded-panel border border-brand-ink bg-brand-ink p-6 text-background"
            >
              <article className="mt-auto">
                <StarRow light />
                <p className="text-sm leading-relaxed">
                  &ldquo;{reviews[5].quote}&rdquo;
                </p>
                <div className="flex items-center justify-between pt-5">
                  <div>
                    <h3 className="text-base font-bold lg:text-lg">
                      {reviews[5].name}
                    </h3>
                    <p className="text-xs text-background/85">
                      {reviews[5].vehicleAndCity}
                    </p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-foreground text-sm font-bold text-background">
                    {reviews[5].initials}
                  </span>
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              animationNum={6}
              timelineRef={testimonialRef}
              className="relative flex flex-[7] flex-col justify-between overflow-hidden bc-panel p-6 text-foreground"
            >
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(16,31,43,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,31,43,0.06)_1px,transparent_1px)] bg-[size:48px_52px] [mask-image:radial-gradient(ellipse_80%_55%_at_50%_0%,#000_70%,transparent_110%)]" />
              <article className="relative z-10 mt-auto">
                <StarRow />
                <p className="text-sm leading-relaxed text-body sm:text-base">
                  &ldquo;Switching our entire intercity EV fleet to BatterCharge
                  cut charging downtime in half. Real-time gun availability and
                  automated monthly GST billing work seamlessly across every
                  corridor.&rdquo;
                </p>
                <div className="flex items-center justify-between pt-6">
                  <div>
                    <h3 className="text-base font-bold text-foreground lg:text-lg">
                      Vikram Malhotra
                    </h3>
                    <p className="text-xs text-body/80">
                      Ioniq 5 Owner • Delhi NCR
                    </p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-foreground text-sm font-bold text-brand">
                    VM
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
