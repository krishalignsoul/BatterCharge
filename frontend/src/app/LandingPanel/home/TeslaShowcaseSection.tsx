"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Zap } from "lucide-react";
import Container from "@/components/Container/Container";
import RevealOnScroll from "@/components/RevealOnScroll/RevealOnScroll";
import { teslaShowcase } from "@/content/LandingPanel/Home/teslaShowcase";

const IS_DEV = process.env.NODE_ENV === "development";
const ANCHOR_STORAGE_KEY = "battercharge_anchors_v1";

export const DEFAULT_PORT_ANCHOR = { x: 91.55, y: 33.1 };

export default function TeslaShowcaseSection() {
  const carBoxRef = useRef<HTMLDivElement>(null);
  const [portPct, setPortPct] = useState(() => {
    if (IS_DEV && typeof window !== "undefined") {
      try {
        const raw = window.localStorage.getItem(ANCHOR_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.port?.x != null && parsed?.port?.y != null) {
            return parsed.port as { x: number; y: number };
          }
        }
      } catch {
        // ignore invalid storage
      }
    }
    return DEFAULT_PORT_ANCHOR;
  });
  const [showDevAnchors, setShowDevAnchors] = useState(false);

  useEffect(() => {
    if (!IS_DEV) return;

    const onToggle = (e: Event) => {
      const detail = (e as CustomEvent<{ active: boolean }>).detail;
      if (typeof detail?.active === "boolean") {
        setShowDevAnchors(detail.active);
      }
    };
    const onReset = () => setPortPct(DEFAULT_PORT_ANCHOR);

    window.addEventListener("charging-anchor-debug-toggle", onToggle);
    window.addEventListener("charging-anchor-reset", onReset);
    return () => {
      window.removeEventListener("charging-anchor-debug-toggle", onToggle);
      window.removeEventListener("charging-anchor-reset", onReset);
    };
  }, []);

  const handlePortPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!IS_DEV || !showDevAnchors) return;
    e.preventDefault();
    e.stopPropagation();

    const onMove = (ev: PointerEvent) => {
      const box = carBoxRef.current;
      if (!box) return;
      const rect = box.getBoundingClientRect();
      const x = Math.min(100, Math.max(0, ((ev.clientX - rect.left) / rect.width) * 100));
      const y = Math.min(100, Math.max(0, ((ev.clientY - rect.top) / rect.height) * 100));
      const next = { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) };
      setPortPct(next);
      window.dispatchEvent(
        new CustomEvent("charging-port-anchor-change", { detail: next })
      );
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.dispatchEvent(new Event("charging-layout-ready"));
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  return (
    <section aria-label={teslaShowcase.badge} data-charging-anchor="tesla-section" className="relative border-t border-line bg-transparent py-16 sm:py-24">
      <Container size="lg">
        <RevealOnScroll className="mx-auto max-w-2xl text-center max-sm:px-5">
          <h2 className="text-h1 font-bold tracking-[-0.025em] text-foreground">
            {teslaShowcase.titleLead}{" "}
            <span className="font-bold text-brand-heading">
              {teslaShowcase.titleAccent}
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-paragraph leading-relaxed text-body/80">
            {teslaShowcase.subtitle}
          </p>
        </RevealOnScroll>

        {/* Exact Aspect-Ratio Car Container (no translate-y reveal so anchor coordinates never drift) */}
        <div className="mt-10">
          <div className="relative mx-auto max-w-4xl">
            <div
              ref={carBoxRef}
              className="relative mx-auto my-4 aspect-[920/311] w-full"
            >
              <Image
                src={teslaShowcase.carImageSrc}
                alt={teslaShowcase.carImageAlt}
                width={920}
                height={311}
                onLoad={() =>
                  window.dispatchEvent(new Event("charging-layout-ready"))
                }
                className="h-full w-full object-contain"
              />

              {/* Permanent Invisible Charging Port Anchor (Percentage-Positioned) */}
              <div
                id="charging-port-anchor"
                data-charging-anchor="car-port"
                onPointerDown={handlePortPointerDown}
                style={{ left: `${portPct.x}%`, top: `${portPct.y}%` }}
                className={`absolute z-20 h-2 w-2 -translate-x-1/2 -translate-y-1/2 ${
                  IS_DEV && showDevAnchors
                    ? "pointer-events-auto cursor-move"
                    : "pointer-events-none"
                }`}
              >
                {/* Green Charging Glow (activates only after full insertion) */}
                <span
                  aria-hidden="true"
                  style={{ opacity: "var(--charge-glow, 0)" }}
                  className="pointer-events-none absolute -inset-5 rounded-full bg-brand/55 blur-md transition-opacity duration-200"
                />

                {/* Minimal Floating Charging Indicator */}
                <div
                  style={{
                    opacity: "var(--charge-glow, 0)",
                    transform:
                      "translateY(calc((1 - var(--charge-glow, 0)) * 6px))",
                  }}
                  className="pointer-events-none absolute -top-14 left-1/2 inline-flex -translate-x-1/2 max-sm:-right-7 max-sm:left-auto max-sm:translate-x-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-brand/40 bg-foreground/90 px-3 py-1 text-small font-semibold text-background shadow-md backdrop-blur-md"
                >
                  <Zap
                    className="h-3 w-3 animate-pulse fill-brand text-brand"
                    strokeWidth={2}
                  />
                  <span>{teslaShowcase.chargingIndicatorLabel}</span>
                </div>

                {/* Dev-Only Green Crosshair */}
                {IS_DEV && showDevAnchors ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-brand bg-brand/20 shadow"
                  >
                    <span className="h-5 w-0.5 bg-brand" />
                    <span className="absolute h-0.5 w-5 bg-brand" />
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
