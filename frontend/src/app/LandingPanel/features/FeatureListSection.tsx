"use client";

import { featureListSectionContent } from "@/content/LandingPanel/Features/featureListSection";
import { type CSSProperties, type PointerEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getContainerClassName } from "@/components/Container/Container";
import { CHARGING_FEATURES, FEATURE_LIST_DATA as data } from "@/content/LandingPanel/Features/featureList";
import FeaturePhone from "./FeaturePhone";

const mobileQuery = "(width < 64rem)";

function subscribeToWidth(update: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export default function FeatureListSection() {
  const mobile = useSyncExternalStore(subscribeToWidth, () => window.matchMedia(mobileQuery).matches, () => false);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const track = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const steps = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function move(direction: number) {
    setActive((index) => Math.max(0, Math.min(CHARGING_FEATURES.length - 1, index + direction)));
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function dragCard(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    const list = steps.current;
    if (!start || start.id !== event.pointerId || !list) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) < Math.max(5, Math.abs(event.clientY - start.y))) return;
    const edge = (active === 0 && dx > 0) || (active === CHARGING_FEATURES.length - 1 && dx < 0);
    list.dataset.dragging = "";
    list.style.setProperty("--drag", `${edge ? dx * 0.12 : Math.sign(dx) * Math.min(Math.abs(dx), list.offsetWidth)}px`);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    const list = steps.current;
    if (!start || start.id !== event.pointerId || !list) return;
    drag.current = null;
    delete list.dataset.dragging;
    list.style.removeProperty("--drag");
    const dx = event.clientX - start.x;
    if (event.type === "pointerup" && Math.abs(dx) >= Math.max(24, Math.abs(event.clientY - start.y))) {
      move(dx < 0 ? 1 : -1);
    }
  }

  useEffect(() => {
    const section = track.current!;
    const panel = frame.current!;
    const list = steps.current!;
    const reveal = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        panel.classList.add("bc-features-entered");
        reveal.disconnect();
      }
    }, { threshold: 0.15 });
    reveal.observe(panel);
    if (mobile) {
      list.style.removeProperty("--feature-offset");
      return () => {
        reveal.disconnect();
        drag.current = null;
        delete list.dataset.dragging;
        list.style.removeProperty("--drag");
      };
    }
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
    window.addEventListener("scroll", schedule, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(request);
      resize.disconnect();
      reveal.disconnect();
    };
  }, [mobile]);

  return (
    <section
      ref={track}
      className={getContainerClassName({ gutter: "lg", className: "bc-features-track" })}
      style={{ "--intervals": CHARGING_FEATURES.length - 1 } as CSSProperties}
    >
      <div ref={frame} className="bc-features-frame">
        <h2 className="text-center text-h1 max-sm:text-h3 sm:max-lg:text-h2 font-bold tracking-tight">
          {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
        </h2>
        <div className="bc-features-grid">
          {!mobile && (
            <div aria-hidden="true" className="bc-features-phone">
              <FeaturePhone screen={CHARGING_FEATURES[active].screen} />
            </div>
          )}
          <div
            className="bc-features-window"
            tabIndex={mobile ? 0 : undefined}
            role={mobile ? "group" : undefined}
            aria-label={mobile ? `${data.titleLead} ${data.titleAccent}` : undefined}
            onPointerDown={mobile ? startDrag : undefined}
            onPointerMove={mobile ? dragCard : undefined}
            onPointerUp={mobile ? endDrag : undefined}
            onPointerCancel={mobile ? endDrag : undefined}
            onLostPointerCapture={mobile ? endDrag : undefined}
            onKeyDown={mobile ? (event) => {
              if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
              event.preventDefault();
              move(event.key === "ArrowRight" ? 1 : -1);
            } : undefined}
          >
            <div
              ref={steps}
              className="bc-features-steps"
              style={mobile ? { "--active": active } as CSSProperties : undefined}
            >
              {CHARGING_FEATURES.map(({ icon: Icon, title, text, screen }, index) => (
                <div
                  key={screen}
                  aria-hidden={mobile && active !== index ? true : undefined}
                  aria-current={active === index ? "step" : undefined}
                  className="bc-features-feature flex gap-4"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line bg-surface text-brand-ink motion-safe:transition-colors">
                    <Icon size={23} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-h6 xl:text-h5 font-bold tracking-tight">{title}</h3>
                    <p className="mt-1 text-copy xl:text-paragraph leading-relaxed text-body/85 xl:mt-2">{text}</p>
                  </div>
                  {mobile && (
                    <div aria-hidden="true" className="bc-features-card-phone">
                      <FeaturePhone screen={screen} active={active === index} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div role="status" className="bc-features-progress">
          <span className="text-copy font-semibold tabular-nums">
            {featureListSectionContent.step} {active + 1} {featureListSectionContent.of} {CHARGING_FEATURES.length}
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
