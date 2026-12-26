"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getContainerClassName } from "@/components/Container/Container";
import TimelineContent from "@/components/TimelineContent/TimelineContent";
import { JOURNEY_DATA as data } from "@/content/LandingPanel/About/journey";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function JourneySection() {
  const list = useRef<HTMLOListElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const rows = Array.from(list.current!.children);
      rows.forEach((row) => {
        const line = row.querySelector("[data-progress]")!;
        const card = row.querySelector("[data-card]")!;
        const number = row.querySelector("[data-number]")!;

        // Each line segment includes the gap below its row, even when cards wrap.
        gsap.from(line, {
          scaleY: 0,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: { trigger: line.parentElement, start: "top 65%", end: "bottom 65%", scrub: true },
        });

        gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 76%",
            end: "center 65%",
            scrub: 0.25,
          },
        })
          .from(number, { scale: 0.8, opacity: 0.3, duration: 0.55 }, 0)
          .from(card, { opacity: 0, y: 32, scale: 0.96, ease: "power1.out", duration: 0.85 }, 0.15);
      });
    });
    return () => media.revert();
  }, { scope: list });

  return (
    <section aria-labelledby="journey-title" className="py-20 lg:py-28">
      <TimelineContent className="mb-16 px-4 text-center motion-reduce:transition-none lg:mb-20">
        <h2 id="journey-title" className="text-h1 max-sm:text-title font-bold tracking-tight">
          {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-balance leading-relaxed text-body text-description">
          {data.subtitle}
        </p>
      </TimelineContent>
      <ol ref={list} className={getContainerClassName({ size: "md" })}>
        {data.milestones.map(({ icon: Icon, title, description }, index) => (
          <li key={title} className="group relative mb-12 last:mb-0 lg:mb-10">
            <span
              aria-hidden
              className="absolute -bottom-12 left-7 top-0 w-0.5 bg-line group-first:top-1/2 group-last:bottom-1/2 sm:left-10 md:left-1/2 lg:-bottom-10"
            >
              <span data-progress className="block h-full bg-brand" />
            </span>
            <div
              className="relative grid grid-cols-[3.5rem_1fr] items-center gap-x-4 sm:grid-cols-[5rem_1fr] sm:gap-x-6 md:grid-cols-[1fr_22%_1fr] lg:gap-x-10"
            >
              <span
                aria-hidden
                data-number
                className="col-start-1 row-start-1 bg-background py-2 text-center text-[2.75rem] font-bold leading-none tracking-tighter text-brand-heading sm:text-6xl md:col-start-2 md:text-8xl lg:text-9xl"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div
                data-card
                className={`relative col-start-2 row-start-1 rounded-panel border border-frame-border bg-foreground text-background px-5 pb-7 pt-10 shadow-floating sm:px-8 sm:pb-9 sm:pt-12 lg:px-10 lg:pb-10 ${
                  index % 2 === 0 ? "md:col-start-3" : "md:col-start-1"
                }`}
              >
                <span className="absolute left-1/2 top-0 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-frame-border bg-body text-brand shadow-panel">
                  <Icon size={21} aria-hidden />
                </span>
                <h3 className="text-balance text-h4 lg:text-h3 font-bold leading-tight tracking-tight">
                  {title}
                </h3>
                <p className="mt-3 text-copy lg:text-paragraph leading-relaxed text-line/85">{description}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
