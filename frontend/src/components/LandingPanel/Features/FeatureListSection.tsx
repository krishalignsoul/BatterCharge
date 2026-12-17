"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { CHARGING_FEATURES, FEATURE_LIST_DATA as data } from "@/constants/LandingPanel";
import { FeaturePhone } from "./FeaturePhone";

export function FeatureListSection() {
  const track = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const steps = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = track.current!;
    const panel = frame.current!;
    const list = steps.current!;
    const last = CHARGING_FEATURES.length - 1;
    let request = 0;

    function update() {
      request = 0;
      const bounds = section.getBoundingClientRect();
      const sticky = panel.getBoundingClientRect();
      const travel = bounds.height - sticky.height;
      if (travel <= 1) {
        list.style.removeProperty("--feature-offset");
        setActive(0);
        return;
      }

      const progress = Math.max(0, Math.min(1, (sticky.top - bounds.top) / travel));
      const position = progress * last;
      // Only the desktop list slides. Smaller screens switch with the phone.
      list.style.setProperty("--feature-offset", String(-position - 0.5));
      setActive(Math.round(position));
    }

    function schedule() {
      if (!request) request = requestAnimationFrame(update);
    }

    const resize = new ResizeObserver(schedule);
    resize.observe(section);
    resize.observe(panel);
    resize.observe(list);
    const reveal = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        panel.classList.add("bc-features-entered");
        reveal.disconnect();
      }
    }, { threshold: 0.15 });
    reveal.observe(panel);
    window.addEventListener("scroll", schedule, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(request);
      resize.disconnect();
      reveal.disconnect();
    };
  }, []);

  return (
    <section
      ref={track}
      className="bc-features-track mx-auto max-w-7xl px-5 sm:px-8"
      style={{ "--intervals": CHARGING_FEATURES.length - 1 } as CSSProperties}
    >
      <div ref={frame} className="bc-features-frame">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
        </h2>
        <div className="bc-features-grid">
          <div aria-hidden="true" className="bc-features-phone">
            <FeaturePhone screen={CHARGING_FEATURES[active].screen} />
          </div>
          <div className="bc-features-window">
            <div ref={steps} className="bc-features-steps">
              {CHARGING_FEATURES.map(({ icon: Icon, title, text }, index) => (
                <div
                  key={title}
                  aria-current={active === index ? "step" : undefined}
                  className="bc-features-feature flex gap-4"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line bg-surface text-brand-ink motion-safe:transition-colors">
                    <Icon size={23} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight xl:text-xl">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-body/85 xl:mt-2 xl:text-base">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div role="status" className="bc-features-progress">
          <span className="text-sm font-semibold tabular-nums">
            Step {active + 1} of {CHARGING_FEATURES.length}
          </span>
          <span aria-hidden="true" className="flex items-center gap-1.5">
            {CHARGING_FEATURES.map(({ title }, index) => (
              <span
                key={title}
                className={`h-1.5 rounded-full transition-all ${index === active ? "w-5 bg-brand" : "w-1.5 bg-foreground/20"}`}
              />
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}
