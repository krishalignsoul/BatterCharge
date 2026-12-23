"use client";

import { clientFeedback } from "@/content/LandingPanel/Home/clientFeedback";
import { Star } from "lucide-react";
import { useRef, useState, type RefObject } from "react";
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

function ReviewCard({ index, timelineRef }: {
  index: number;
  timelineRef?: RefObject<HTMLDivElement | null>;
}) {
  const item = clientFeedback.items[index];
  const position = index % 6;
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
  const className = `relative flex flex-col justify-between overflow-hidden rounded-[18px] p-3.5 sm:rounded-panel sm:p-6 ${tone}`;
  const content = (
    <>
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
    </>
  );

  return timelineRef ? (
    <TimelineContent animationNum={position} timelineRef={timelineRef} className={className}>
      {content}
    </TimelineContent>
  ) : (
    <div className={`${className} h-full`}>{content}</div>
  );
}

function MobileReviews() {
  const reviews = clientFeedback.items;
  const count = reviews.length;
  const [step, setStep] = useState(0);
  const [drag, setDrag] = useState(0);
  const start = useRef<number | null>(null);
  const wrap = (index: number) => ((index % count) + count) % count;
  const active = wrap(step);

  return (
    <div className="mt-10 overflow-hidden sm:mt-12 md:hidden">
      {/* A 24px inset minus the 10px gap leaves 14px of each adjacent card. */}
      <div
        className="grid touch-pan-y touch-pinch-zoom select-none px-[24px] py-4"
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          start.current = event.clientX;
        }}
        onPointerMove={(event) => {
          if (!event.isPrimary || start.current === null) return;
          const limit = event.currentTarget.clientWidth - 38;
          setDrag(Math.max(-limit, Math.min(limit, event.clientX - start.current)));
        }}
        onPointerUp={(event) => {
          if (!event.isPrimary || start.current === null) return;
          const distance = event.clientX - start.current;
          if (Math.abs(distance) >= 32) {
            setStep(step - Math.sign(distance));
          }
          start.current = null;
          setDrag(0);
        }}
        onLostPointerCapture={(event) => {
          if (!event.isPrimary) return;
          start.current = null;
          setDrag(0);
        }}
      >
        {/* Keep every review in the same grid cell so the tallest sets the height. */}
        {Array.from({ length: Math.max(count, 5) }, (_, slot) => {
          const offset = slot - 2;
          const index = wrap(active + offset);
          return (
            <div
              key={step + offset}
              aria-hidden={offset !== 0}
              className={`col-start-1 row-start-1 min-w-0 ${drag === 0 ? "motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out" : ""}`}
              style={{ transform: `translateX(calc(${offset * 100}% + ${offset * 10 + drag}px))` }}
            >
              <ReviewCard index={index} />
            </div>
          );
        })}
      </div>
      <div className="flex justify-center">
        {reviews.map((review, index) => (
          <button
            key={review.name}
            type="button"
            aria-label={review.name}
            aria-current={active === index ? "true" : undefined}
            onClick={() => setStep(step + index - active)}
            className="grid size-7 place-items-center"
          >
            <span className={`h-1.5 rounded-full transition-all ${active === index ? "w-5 bg-brand" : "w-1.5 bg-foreground/25"}`} />
          </button>
        ))}
      </div>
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

        <MobileReviews />
        <div className="mt-10 hidden w-full md:grid gap-2.5 sm:mt-12 sm:gap-3 lg:grid-cols-3">
          {Array.from({ length: Math.ceil(reviews.length / 2) }, (_, column) => {
            const start = column * 2;
            const rows = [
              "lg:auto-rows-auto lg:grid-rows-[1fr_auto]",
              "",
              "lg:auto-rows-auto lg:grid-rows-[auto_1fr]",
            ];
            return (
              <div key={column} className={`grid auto-rows-fr grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-1 ${rows[column % 3]}`}>
                {reviews.slice(start, start + 2).map((item, index) => (
                  <ReviewCard key={item.name} index={start + index} timelineRef={testimonialRef} />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ClientFeedback;
