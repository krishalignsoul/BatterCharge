"use client";

import { Children, useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import styles from "@/styles/common/CurvedCarousel/CurvedCarousel.module.css";
import theme from "@/styles/common/Card/Card.module.css";

interface CurvedCarouselProps {
  label: string;
  children: ReactNode;
  className?: string;
  /** Disable the default surface when children provide their own card. */
  wrapInCard?: boolean;
  selectedIndex?: number;
  onIndexChange?: (index: number) => void;
  intervalMs?: number;
  showPlaybackControl?: boolean;
  collapsed?: boolean;
  onToggle?: () => void;
  emptyMessage?: string;
}

/** Each child fills one card. Set intervalMs to 0 for manual navigation. */
export function CurvedCarousel({
  label,
  children,
  className,
  wrapInCard = true,
  selectedIndex = -1,
  onIndexChange,
  intervalMs = 10_000,
  showPlaybackControl = true,
  collapsed = false,
  onToggle,
  emptyMessage = "No items available.",
}: CurvedCarouselProps) {
  const listId = useId();
  const slides = Children.toArray(children);
  const count = slides.length;
  const [position, setPosition] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const [lastSelection, setLastSelection] = useState({ index: -1, count: 0 });
  if (lastSelection.index !== selectedIndex || lastSelection.count !== count) {
    setLastSelection({ index: selectedIndex, count });
    if (selectedIndex >= 0 && selectedIndex < count) {
      const steps = ((selectedIndex - position) % count + count) % count;
      setPosition(position + (steps > count / 2 ? steps - count : steps));
    }
  }

  const move = useCallback((direction: number) => {
    if (count < 2) return;
    const next = position + direction;
    setPosition(next);
    onIndexChange?.(((next % count) + count) % count);
  }, [count, position, onIndexChange]);

  useEffect(() => {
    if (collapsed || paused || focused || count < 2 || intervalMs <= 0) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const syncTimer = () => {
      window.clearInterval(timer);
      if (document.hasFocus() && !document.hidden && !motion.matches) {
        timer = window.setInterval(() => move(1), intervalMs);
      }
    };
    syncTimer();
    window.addEventListener("focus", syncTimer);
    window.addEventListener("blur", syncTimer);
    document.addEventListener("visibilitychange", syncTimer);
    motion.addEventListener("change", syncTimer);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", syncTimer);
      window.removeEventListener("blur", syncTimer);
      document.removeEventListener("visibilitychange", syncTimer);
      motion.removeEventListener("change", syncTimer);
    };
  }, [collapsed, paused, focused, count, move, intervalMs]);

  const radius = count >= 5 ? 2 : count >= 3 ? 1 : 0;
  // Keep every entering and leaving card mounted for a jump from either edge to centre.
  const bufferedRadius = count <= 1 ? 0 : radius + Math.max(1, radius);
  const controls = "pointer-events-auto grid size-9 cursor-pointer place-items-center rounded-full border border-foreground/15 bg-surface text-foreground shadow-md hover:bg-lime-wash";

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      className={`overflow-x-clip ${className ?? ""}`}
    >
      <div className="mb-2 flex items-center justify-center gap-2 empty:hidden">
        {onToggle && (
          <button
            type="button"
            aria-expanded={!collapsed}
            aria-controls={listId}
            aria-label={`${collapsed ? "Show" : "Collapse"} ${label}`}
            onClick={onToggle}
            className="pointer-events-auto flex min-h-8 cursor-pointer items-center rounded-full bg-surface px-4 text-sm font-semibold shadow-md"
          >
            {collapsed ? `${label} (${count})` : <span className="h-1.5 w-10 rounded-full bg-foreground/45" />}
          </button>
        )}
        {showPlaybackControl && !collapsed && intervalMs > 0 && count > 1 && (
          <button
            type="button"
            className={`${controls} motion-reduce:hidden`}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        )}
      </div>
      <div id={listId} hidden={collapsed} className="relative">
        {!count ? (
          <p className="mx-auto w-fit rounded-full bg-surface px-5 py-3 text-sm shadow-sm">{emptyMessage}</p>
        ) : (
          <ul
            className={styles.track}
            data-radius={radius}
            onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
            onBlur={() => setFocused(false)}
            onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
            onTouchEnd={(event) => {
              if (touchStart.current === null || count < 2) return;
              const delta = touchStart.current - event.changedTouches[0].clientX;
              if (Math.abs(delta) > 40) move(Math.sign(delta));
              touchStart.current = null;
            }}
          >
            {Array.from({ length: bufferedRadius * 2 + 1 }, (_, i) => {
              const offset = i - bufferedRadius;
              const slot = position + offset;
              const index = ((slot % count) + count) % count;
              const depth = Math.abs(offset);
              return (
                <li
                  key={slot}
                  className={wrapInCard ? `${theme.card} ${styles.card}` : styles.card}
                  style={{ "--offset": offset, "--depth": depth } as React.CSSProperties}
                  data-depth={depth}
                  inert={depth > radius}
                  aria-label={`${index + 1} of ${count}`}
                >
                  {slides[index]}
                </li>
              );
            })}
          </ul>
        )}
        {count > 1 && (
          <>
            <button type="button" aria-label="Previous slide" className={`${controls} absolute left-1 top-1/2 -translate-y-1/2`} onClick={() => move(-1)}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" aria-label="Next slide" className={`${controls} absolute right-1 top-1/2 -translate-y-1/2`} onClick={() => move(1)}>
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>
    </section>
  );
}
