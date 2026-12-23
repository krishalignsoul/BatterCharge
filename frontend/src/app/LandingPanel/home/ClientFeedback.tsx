"use client";

import { clientFeedback } from "@/content/LandingPanel/Home/clientFeedback";
import { Star } from "lucide-react";
import { useRef } from "react";
import { TimelineContent } from "@/components/TimelineContent/TimelineContent";

function StarRow({ light = false }: { light?: boolean }) {
  return (
    <div className="mb-2 flex items-center gap-0.5 sm:mb-3 sm:gap-1" aria-label={clientFeedback.rating}>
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
  const reviews = clientFeedback.items;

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
            {clientFeedback.heading}{" "}
            <span className="font-bold text-brand-heading">
              {clientFeedback.highlight}
            </span>
          </TimelineContent>

          <TimelineContent
            as="div"
            animationNum={1}
            timelineRef={testimonialRef}
            className="flex justify-center"
          >
            <p className="text-xs font-semibold text-body sm:text-sm">
              {clientFeedback.badgeText}
            </p>
          </TimelineContent>
        </article>

        {/* 3-Column Asymmetric Bento Grid (2-column compact cards on mobile) */}
        <div className="mt-10 grid w-full gap-2.5 sm:mt-12 sm:gap-3 lg:grid-cols-3">
          {Array.from({ length: Math.ceil(reviews.length / 2) }, (_, column) => {
            const start = column * 2;
            const rows = [
              "lg:auto-rows-auto lg:grid-rows-[1fr_auto]",
              "",
              "lg:auto-rows-auto lg:grid-rows-[auto_1fr]",
            ];
            return (
              <div key={column} className={`grid auto-rows-fr grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-1 ${rows[column % 3]}`}>
                {reviews.slice(start, start + 2).map((item, index) => {
                  const position = (start + index) % 6;
                  const tall = position === 0 || position === 5;
                  const green = position === 1 || position === 4;
                  const tone = tall
                    ? "bc-panel text-foreground lg:pt-16"
                    : green
                      ? "border border-brand-ink bg-brand-ink text-background"
                      : "border border-foreground bg-foreground text-background";
                  const avatar = tall
                    ? "bg-foreground text-brand sm:h-12 sm:w-12 sm:text-sm"
                    : green
                      ? "bg-foreground text-background sm:h-12 sm:w-12 sm:text-sm"
                      : "bg-body text-brand sm:h-11 sm:w-11 sm:text-xs";
                  return (
                    <TimelineContent
                      key={item.name}
                      animationNum={position}
                      timelineRef={testimonialRef}
                      className={`relative flex flex-col justify-between overflow-hidden rounded-[18px] p-3.5 sm:rounded-panel sm:p-6 ${tone}`}
                    >
                      {tall && (
                        <div className="pointer-events-none absolute inset-0 bg-grid-lines [mask-image:radial-gradient(ellipse_80%_55%_at_50%_0%,currentColor_70%,transparent_110%)]" />
                      )}
                      <article className="relative z-10 flex h-full flex-col justify-between lg:mt-auto lg:block lg:h-auto">
                        <div>
                          <StarRow light={green} />
                          <p className={`text-xs leading-relaxed ${tall ? "text-body sm:text-base" : green ? "sm:text-sm" : "text-line sm:text-sm"}`}>
                            &ldquo;{item.quote}&rdquo;
                          </p>
                        </div>
                        <div className={`flex items-end justify-between gap-2 pt-3.5 ${tall ? "sm:items-center sm:pt-6" : "sm:pt-5"}`}>
                          <div className="min-w-0">
                            <h3 className="text-xs font-bold sm:text-base lg:text-lg">{item.name}</h3>
                            <p className={`text-[10px] leading-snug sm:text-xs ${tall ? "text-body/80" : green ? "text-background/85" : "text-line/75"}`}>
                              {item.vehicleAndCity}
                            </p>
                          </div>
                          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold sm:rounded-xl ${avatar}`}>
                            {item.initials}
                          </span>
                        </div>
                      </article>
                    </TimelineContent>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ClientFeedback;
