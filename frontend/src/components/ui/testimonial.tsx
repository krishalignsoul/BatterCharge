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
              ? "fill-[#F7F9F5] text-[#F7F9F5]"
              : "fill-[#77B028] text-[#77B028]"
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
      className="relative border-t border-[#101F2B]/10 bg-transparent py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-8">
        {/* Header */}
        <article className="mx-auto max-w-2xl space-y-3 text-center">
          <TimelineContent
            as="h2"
            animationNum={0}
            timelineRef={testimonialRef}
            className="text-3xl font-normal tracking-[-0.025em] text-[#101F2B] sm:text-5xl"
          >
            Loved by{" "}
            <span className="font-serif italic font-normal text-[#77B028]">
              EV Drivers
            </span>
          </TimelineContent>

          <TimelineContent
            as="div"
            animationNum={1}
            timelineRef={testimonialRef}
            className="flex justify-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#101F2B]/12 bg-[#DCE7E3]/60 px-4 py-1.5 text-xs font-semibold text-[#101F2B] sm:text-sm">
              <Star className="h-4 w-4 fill-[#77B028] text-[#77B028]" />
              <span>{REVIEWS_DATA.badgeText}</span>
            </span>
          </TimelineContent>
        </article>

        {/* 3-Column Asymmetric Bento Grid */}
        <div className="mt-12 flex w-full flex-col gap-3 lg:grid lg:grid-cols-3">
          {/* Left Column: Tall Sage Card + Short Green Card */}
          <div className="flex h-full flex-col gap-3 md:flex-row lg:flex-col">
            <TimelineContent
              animationNum={0}
              timelineRef={testimonialRef}
              className="relative flex flex-[7] flex-col justify-between overflow-hidden rounded-2xl border border-[#101F2B]/12 bg-[#DCE7E3]/55 p-6 text-[#101F2B]"
            >
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(16,31,43,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,31,43,0.06)_1px,transparent_1px)] bg-[size:48px_52px] [mask-image:radial-gradient(ellipse_80%_55%_at_50%_0%,#000_70%,transparent_110%)]" />
              <article className="relative z-10 mt-auto">
                <StarRow />
                <p className="text-sm leading-relaxed text-[#263D47] sm:text-base">
                  &ldquo;{reviews[0].quote}&rdquo;
                </p>
                <div className="flex items-center justify-between pt-6">
                  <div>
                    <h3 className="text-base font-bold text-[#101F2B] lg:text-lg">
                      {reviews[0].name}
                    </h3>
                    <p className="text-xs text-[#263D47]/80">
                      {reviews[0].vehicleAndCity}
                    </p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#101F2B] text-sm font-bold text-[#77B028]">
                    {reviews[0].initials}
                  </span>
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              animationNum={1}
              timelineRef={testimonialRef}
              className="relative flex flex-[3] flex-col justify-between overflow-hidden rounded-2xl border border-[#77B028] bg-[#77B028] p-6 text-[#F7F9F5]"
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
                    <p className="text-xs text-[#F7F9F5]/85">
                      {reviews[1].vehicleAndCity}
                    </p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#101F2B] text-sm font-bold text-[#F7F9F5]">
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
                className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-[#101F2B] bg-[#101F2B] p-6 text-[#F7F9F5]"
              >
                <article className="mt-auto">
                  <StarRow />
                  <p className="text-sm leading-relaxed text-[#DCE7E3]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="flex items-end justify-between pt-5">
                    <div>
                      <h3 className="text-base font-bold text-[#F7F9F5] lg:text-lg">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#DCE7E3]/75">
                        {item.vehicleAndCity}
                      </p>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#263D47] text-xs font-bold text-[#77B028]">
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
              className="relative flex flex-[3] flex-col justify-between overflow-hidden rounded-2xl border border-[#77B028] bg-[#77B028] p-6 text-[#F7F9F5]"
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
                    <p className="text-xs text-[#F7F9F5]/85">
                      {reviews[5].vehicleAndCity}
                    </p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#101F2B] text-sm font-bold text-[#F7F9F5]">
                    {reviews[5].initials}
                  </span>
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              animationNum={6}
              timelineRef={testimonialRef}
              className="relative flex flex-[7] flex-col justify-between overflow-hidden rounded-2xl border border-[#101F2B]/12 bg-[#DCE7E3]/55 p-6 text-[#101F2B]"
            >
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(16,31,43,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,31,43,0.06)_1px,transparent_1px)] bg-[size:48px_52px] [mask-image:radial-gradient(ellipse_80%_55%_at_50%_0%,#000_70%,transparent_110%)]" />
              <article className="relative z-10 mt-auto">
                <StarRow />
                <p className="text-sm leading-relaxed text-[#263D47] sm:text-base">
                  &ldquo;Switching our entire intercity EV fleet to BatterCharge
                  cut charging downtime in half. Real-time gun availability and
                  automated monthly GST billing work seamlessly across every
                  corridor.&rdquo;
                </p>
                <div className="flex items-center justify-between pt-6">
                  <div>
                    <h3 className="text-base font-bold text-[#101F2B] lg:text-lg">
                      Vikram Malhotra
                    </h3>
                    <p className="text-xs text-[#263D47]/80">
                      Ioniq 5 Owner • Delhi NCR
                    </p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#101F2B] text-sm font-bold text-[#77B028]">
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
