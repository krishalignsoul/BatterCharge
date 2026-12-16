"use client";

import { TEAM_GALLERY_DATA as data, TEAM_MEMBERS as team } from "@/constants/LandingPanel";
import { useEffect, useRef } from "react";
import styles from "@/styles/LandingPanel/Section/AboutUs/TeamGallery.module.css";

// The portrait sheet has four columns and three rows.
function portraitPosition(index: number) {
  return `${((index % 4) / 3) * 100}% ${Math.floor(index / 4) * 50}%`;
}

export function TeamGallery() {
  const gallery = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = gallery.current;
    if (!element) return;
    const style = element.style;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let previousTime = 0;
    let previousY = 0;
    let velocity = 0;
    let acceleration = 0;
    let direction = 1;
    let phase = 0;

    function animate(now: number) {
      const elapsed = Math.max(1, now - previousTime) / 1000;
      const speed = (window.scrollY - previousY) / elapsed;
      previousY = window.scrollY;
      previousTime = now;

      // Smooth the scroll speed with a damped spring, including on low-frame-rate screens.
      const dt = Math.min(elapsed, 0.05);
      const steps = Math.ceil(dt * 120);
      const step = dt / steps;
      for (let i = 0; i < steps; i++) {
        acceleration += (400 * (speed - velocity) - 50 * acceleration) * step;
        velocity += acceleration * step;
      }
      if (Math.abs(velocity) > 1) direction = Math.sign(velocity);

      // Each track holds two copies. Wrap exactly one row every ~36 seconds at rest.
      phase = (phase + direction * dt * 0.0275 * (1 + Math.abs(velocity) / 300) + 1) % 1;
      style.setProperty("--first-x", `${-50 * ((phase + 0.5) % 1)}%`);
      style.setProperty("--second-x", `${50 * (phase - 1)}%`);
      frame = requestAnimationFrame(animate);
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (!visible || reduced.matches || document.hidden) return;
      previousY = window.scrollY;
      previousTime = performance.now();
      velocity = acceleration = 0;
      frame = requestAnimationFrame(animate);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section aria-labelledby="team-title" className={`${styles.section} overflow-hidden border-y border-line py-16 text-center lg:py-24`}>
      <header className="mx-auto max-w-4xl px-4">
        <h2 id="team-title" className="text-balance text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {data.titleLead} <span className="text-brand-heading sm:block">{data.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-balance leading-relaxed text-body sm:text-xl sm:leading-relaxed">
          {data.subtitle}
        </p>
      </header>
      <p className="mt-3 px-4 text-sm text-muted">
        {data.note}
      </p>
      <div ref={gallery} className={styles.gallery}>
        {[team.slice(0, 6), team.slice(6)].map((row, index) => (
          <div key={index} className={styles.track}>
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy} className={styles.row}>
                {row.map(([name, role], position) => (
                  <li key={name} className="bc-panel p-3 pb-5">
                    <div className="aspect-square overflow-hidden rounded-detail bg-mint" aria-hidden="true">
                      <div
                        className={styles.portrait}
                        style={{ backgroundPosition: portraitPosition(index * 6 + position) }}
                      />
                    </div>
                    <h3 className="mt-4 font-bold sm:text-lg">{name}</h3>
                    <p className="mt-1 text-xs text-muted sm:text-sm">{role}</p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
