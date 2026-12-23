"use client";

import { hero } from "@/content/LandingPanel/Home/hero";
import { heroVideo } from "@/content/LandingPanel/Home/heroBackup";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LANDING_ROUTES } from "@/constants/routes";

export function HeroSectionBackup() {
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    let curProgress = 0;
    let curTime = 0;

    const tick = () => {
      const track = trackRef.current;
      const video = videoRef.current;

      if (track) {
        const rect = track.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        const targetProgress =
          scrollable > 0
            ? Math.min(Math.max(-rect.top / scrollable, 0), 1)
            : 0;

        curProgress += (targetProgress - curProgress) * 0.14;
        setProgress(curProgress);

        if (video && Number.isFinite(video.duration) && video.duration > 0) {
          // Stop before the mid-video crossfade/flip (~3.4s) so the car keeps the same direction
          const cleanEnd = Math.min(video.duration - 1 / 60, 3.15);
          const targetTime = curProgress * cleanEnd;
          curTime += (targetTime - curTime) * 0.18;

          if (!video.seeking && Math.abs(video.currentTime - curTime) > 1 / 60) {
            video.currentTime = Math.max(0, curTime);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const heroOpacity = Math.max(1 - progress * 1.85, 0);
  const heroTranslateY = progress * -36;
  const calloutProgress = Math.min(Math.max((progress - 0.62) / 0.25, 0), 1);

  return (
    <section className="relative bg-foreground">
      <div ref={trackRef} className="relative h-[300vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Full-Bleed Scroll-Scrubbed Highway EV Video */}
          <video
            ref={videoRef}
            src={heroVideo.videoSrc}
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Subtle Top Sky Gradient Scrim for Crisp Text Legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[58%] bg-gradient-to-b from-foreground/75 via-foreground/35 to-transparent"
          />

          {/* Hero Content Overlay Centered in Upper Sky Area */}
          <div
            style={{
              opacity: heroOpacity,
              transform: `translate3d(0, ${heroTranslateY}px, 0)`,
            }}
            className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 pt-16 text-center sm:px-8 sm:pt-24"
          >
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-background drop-shadow-sm sm:text-6xl">
              {hero.titleLead} {hero.titleAccent}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-line sm:text-base">
              {hero.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href={LANDING_ROUTES.howItWorks}
                className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-xs font-semibold text-foreground shadow-md transition-transform duration-300 hover:-translate-y-0.5 hover:bg-line sm:text-sm"
              >
                {hero.primaryCtaLabel}
              </Link>

              <Link
                href={LANDING_ROUTES.cta}
                className="inline-flex items-center rounded-full border border-background/35 bg-foreground/40 px-6 py-3 text-xs font-semibold text-background backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-foreground/65 sm:text-sm"
              >
                {hero.secondaryCtaLabel}
              </Link>
            </div>
          </div>

          {/* Arrival Callout Pill Revealed as the EV Reaches the Station */}
          <div
            style={{
              opacity: calloutProgress,
              transform: `translate3d(0, ${(1 - calloutProgress) * 18}px, 0)`,
            }}
            className="pointer-events-none absolute inset-x-0 bottom-10 z-10 flex justify-center px-4"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-line/30 bg-foreground/80 px-5 py-2.5 text-xs font-semibold text-background shadow-lg backdrop-blur-md sm:text-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
              {heroVideo.arrivalCallout}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
