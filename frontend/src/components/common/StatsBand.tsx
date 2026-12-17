"use client";

import {
  forwardRef,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import type { CSSProperties } from "react";
import { animate, useInView } from "framer-motion";

export type StatVisual =
  | { kind: "trend"; values: number[] }
  | { kind: "uptime"; days: number[] }
  | { kind: "distribution"; bins: number[]; max: number; marker: number }
  | { kind: "map"; points: [number, number][] };

export interface Stat {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  notation?: "compact" | "standard";
  detail?: string;
  context?: string;
  visual?: StatVisual;
}

export type StatsBandLayout = "plain" | "divided";

export interface StatsBandProps {
  /** Three or four stats read best, or six in a 3x2 grid. */
  stats?: Stat[];
  /** `plain` lets the stats float on whitespace; `divided` sets them in a clean panel grid. */
  layout?: StatsBandLayout;
  title?: string;
  description?: string;
  /** Seconds each number takes to count up. Defaults to 1.6. */
  duration?: number;
  /** Number formatting locale. Fixed by default so server and client agree. */
  locale?: string;
  className?: string;
}

const motionTokens = {
  ease: {
    enter: [0.16, 1, 0.3, 1] as const,
  },
} as const;

const WORLD = {
  columns: 48,
  rows: 22,
  west: -180,
  east: 180,
  north: 82,
  south: -56,
} as const;

// Coarse 48x22 continental landmass silhouette (1 = land, 0 = ocean)
const WORLD_GRID = [
  "000000000000000001111000000000000000000000000000",
  "000011111110000011111100000001111111110000000000",
  "000111111111100001111000011111111111111111000000",
  "000111111111110000000001111111111111111111110000",
  "000011111111110000000011111111111111111111110000",
  "000001111111100000000011111111111111111111100000",
  "000000111111000000000011111111111111111111000000",
  "000000011110000000000001111111111111111110000000",
  "000000001110000000000011111111111111111100000000",
  "000000000110000000000111111111111111111000000000",
  "000000000011000000000111111111111111110000000000",
  "000000000001110000000011111111111111000000000000",
  "000000000001111100000001111100111000000000000000",
  "000000000000111111000000111100011000000000000000",
  "000000000000111111000000111000000000011100000000",
  "000000000000011111000000111000000000111110000000",
  "000000000000011110000000011000000000111110000000",
  "000000000000001100000000000000000000011000000000",
  "000000000000001100000000000000000000000000000000",
  "000000000000001000000000000000000000000000000000",
  "000000000000000000000000000000000000000000000000",
  "000000000000000000000000000000000000000000000000",
];

const worldLand: boolean[] = WORLD_GRID.flatMap((row) =>
  Array.from(row, (ch) => ch === "1")
);

const exampleStats: Stat[] = [
  {
    label: "Charging Stations",
    value: 5000,
    suffix: "+",
    detail: "Live across highways and metro corridors",
    context: "Real-time OCPP status verified every 15s",
    visual: {
      kind: "trend",
      values: [950, 1420, 2180, 3050, 4120, 5000],
    },
  },
  {
    label: "Cities Covered",
    value: 100,
    suffix: "+",
    detail: "Connected across India in one map",
    context: "From Delhi-Mumbai expressways to Tier-2 hubs",
    visual: {
      kind: "map",
      points: [
        [72.83, 21.17], // Surat
        [72.57, 23.02], // Ahmedabad
        [72.88, 19.07], // Mumbai
        [73.85, 18.52], // Pune
        [77.59, 12.97], // Bengaluru
        [77.21, 28.61], // Delhi
        [80.27, 13.08], // Chennai
        [78.48, 17.38], // Hyderabad
        [88.36, 22.57], // Kolkata
        [75.78, 26.91], // Jaipur
      ],
    },
  },
  {
    label: "Port Accuracy",
    value: 99.4,
    decimals: 1,
    suffix: "%",
    detail: "Verified bay availability before you arrive",
    context: "Eliminates dead chargers and occupied bay trips",
    visual: {
      kind: "uptime",
      days: [
        100, 100, 99.6, 100, 100, 99.8, 100, 100, 99.4, 100,
        100, 100, 99.7, 100, 100, 100, 99.5, 100, 100, 100,
        99.9, 100, 100, 100,
      ],
    },
  },
  {
    label: "Start Time",
    value: 30,
    suffix: " sec",
    detail: "From plugging in to live kW telemetry",
    context: "1-tap QR start & unified wallet auto-settle",
    visual: {
      kind: "distribution",
      bins: [4, 14, 34, 48, 36, 20, 10, 5, 3, 2],
      max: 60,
      marker: 30,
    },
  },
];

type Bezier = [number, number, number, number];
const enter = [...motionTokens.ease.enter] as Bezier;
const STAGGER = 0.09;

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(REDUCE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** Reduced motion, read after hydration so the server and first client render agree. */
function useReducedMotionSafe() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCE).matches,
    () => false
  );
}

/**
 * Formats a stat's number, split from its compact unit so the unit can sit beside the digits like a suffix.
 */
function useFormat(stat: Stat, locale: string) {
  return useMemo(() => {
    const decimals = stat.decimals ?? 0;
    const digits = new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      numberingSystem: "latn",
    });
    if (stat.notation !== "compact") {
      return { unit: "", format: (value: number) => digits.format(value) };
    }
    const size = Math.abs(stat.value);
    const scale =
      size >= 1e12
        ? 1e12
        : size >= 1e9
          ? 1e9
          : size >= 1e6
            ? 1e6
            : size >= 1e3
              ? 1e3
              : 1;
    const unit =
      scale === 1
        ? ""
        : (new Intl.NumberFormat(locale, { notation: "compact" })
            .formatToParts(scale)
            .find((part) => part.type === "compact")?.value ?? "");
    return { unit, format: (value: number) => digits.format(value / scale) };
  }, [stat.decimals, stat.notation, stat.value, locale]);
}

function CountUp({
  stat,
  run,
  delay,
  duration,
  reduced,
  locale,
}: {
  stat: Stat;
  run: boolean;
  delay: number;
  duration: number;
  reduced: boolean;
  locale: string;
}) {
  const live = useRef<HTMLSpanElement>(null);
  const done = useRef(false);
  const { unit, format } = useFormat(stat, locale);
  const final = format(stat.value);
  const suffix = `${unit}${stat.suffix ?? ""}`;

  useLayoutEffect(() => {
    if (reduced || done.current || !live.current) return;
    live.current.textContent = format(0);
  }, [format, reduced]);

  useEffect(() => {
    const node = live.current;
    if (!node) return;
    if (reduced) {
      node.textContent = final;
      done.current = true;
      return;
    }
    if (!run || done.current) return;
    const controls = animate(0, stat.value, {
      duration,
      delay,
      ease: enter,
      onUpdate: (latest) => {
        node.textContent = format(latest);
      },
      onComplete: () => {
        node.textContent = final;
        done.current = true;
      },
    });
    return () => controls.stop();
  }, [run, reduced, stat.value, delay, duration, format, final]);

  return (
    <>
      <span className="bc-stats-sr-only">
        {stat.prefix}
        {final}
        {suffix}
      </span>
      <span className="bc-stats-number" aria-hidden="true">
        {stat.prefix && <span className="bc-stats-prefix">{stat.prefix}</span>}
        <span className="bc-stats-digits">
          <span className="bc-stats-sizer">{final}</span>
          <span ref={live} className="bc-stats-live">
            {final}
          </span>
        </span>
        {suffix && <span className="bc-stats-suffix">{suffix}</span>}
      </span>
    </>
  );
}

function Trend({ values }: { values: number[] }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const points = values.map(
    (value, index) =>
      [
        values.length > 1 ? (index / (values.length - 1)) * 100 : 100,
        36 - ((value - min) / span) * 32,
      ] as const
  );
  const line = points
    .map(([x, y], index) => `${index ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`)
    .join(" ");
  const [endX, endY] = points[points.length - 1];
  return (
    <div className="bc-stats-trend">
      <svg className="bc-stats-draw" viewBox="0 0 100 40" preserveAspectRatio="none">
        <path className="bc-stats-area" d={`${line} L100 40 L0 40 Z`} />
        <path className="bc-stats-line" d={line} vectorEffect="non-scaling-stroke" />
      </svg>
      <span
        className="bc-stats-end-dot"
        style={{ left: `${endX}%`, top: `${(endY / 40) * 100}%` }}
      />
    </div>
  );
}

function Uptime({ days }: { days: number[] }) {
  return (
    <div className="bc-stats-bars" data-dense="">
      {days.map((uptime, index) => (
        <span
          key={index}
          className="bc-stats-bar"
          data-ink={uptime < 100 ? "" : undefined}
          style={
            {
              "--j": index / days.length,
              "--h": Math.min(1, Math.max(0.3, 1 - (100 - uptime) * 0.7)),
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

function Distribution({
  bins,
  max,
  marker,
}: {
  bins: number[];
  max: number;
  marker: number;
}) {
  const peak = Math.max(...bins) || 1;
  const width = max / bins.length;
  return (
    <div className="bc-stats-bars">
      {bins.map((count, index) => (
        <span
          key={index}
          className="bc-stats-bar"
          data-ink={index * width < marker ? "" : undefined}
          style={
            {
              "--j": index / bins.length,
              "--h": Math.max(0.04, count / peak),
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

const cellOf = (lon: number, lat: number) => {
  const x = Math.floor(
    (((((lon - WORLD.west) % 360) + 360) % 360) / (WORLD.east - WORLD.west)) *
      WORLD.columns
  );
  const y = Math.floor(
    ((WORLD.north - lat) / (WORLD.north - WORLD.south)) * WORLD.rows
  );
  return [
    Math.min(WORLD.columns - 1, Math.max(0, x)),
    Math.min(WORLD.rows - 1, Math.max(0, y)),
  ] as const;
};

function nearestLand(lon: number, lat: number) {
  const [x, y] = cellOf(lon, lat);
  let best = y * WORLD.columns + x;
  let distance = Infinity;
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      const cx = x + dx;
      const cy = y + dy;
      if (
        cx < 0 ||
        cy < 0 ||
        cx >= WORLD.columns ||
        cy >= WORLD.rows ||
        !worldLand[cy * WORLD.columns + cx]
      ) {
        continue;
      }
      const d = dx * dx + dy * dy;
      if (d < distance) {
        distance = d;
        best = cy * WORLD.columns + cx;
      }
    }
  }
  return best;
}

function WorldMap({ points }: { points: [number, number][] }) {
  const lit = useMemo(
    () => new Set(points.map(([lon, lat]) => nearestLand(lon, lat))),
    [points]
  );
  return (
    <div className="bc-stats-map">
      <svg className="bc-stats-draw" viewBox={`0 0 ${WORLD.columns} ${WORLD.rows}`}>
        {worldLand.map(
          (land, index) =>
            land &&
            !lit.has(index) && (
              <circle
                key={index}
                className="bc-stats-land"
                cx={(index % WORLD.columns) + 0.5}
                cy={Math.floor(index / WORLD.columns) + 0.5}
                r={0.3}
              />
            )
        )}
        {[...lit].map((index) => (
          <circle
            key={index}
            className="bc-stats-lit"
            cx={(index % WORLD.columns) + 0.5}
            cy={Math.floor(index / WORLD.columns) + 0.5}
            r={0.5}
          />
        ))}
      </svg>
    </div>
  );
}

function Visual({ visual }: { visual: StatVisual }) {
  switch (visual.kind) {
    case "trend":
      return <Trend values={visual.values} />;
    case "uptime":
      return <Uptime days={visual.days} />;
    case "distribution":
      return (
        <Distribution
          bins={visual.bins}
          max={visual.max}
          marker={visual.marker}
        />
      );
    case "map":
      return <WorldMap points={visual.points} />;
  }
}

/** Animated stat cards with count-up figures, hover context, and inline proof visuals. */
export const StatsBand = forwardRef<HTMLElement, StatsBandProps>(
  function StatsBand(
    {
      stats = exampleStats,
      layout = "plain",
      title,
      description,
      duration = 1.6,
      locale = "en-US",
      className,
    },
    ref
  ) {
    const id = useId();
    const list = useRef<HTMLDListElement>(null);
    const inView = useInView(list, { once: true, amount: 0.25 });
    const reduced = useReducedMotionSafe();
    const withVisuals = stats.some((stat) => stat.visual);

    return (
      <section
        ref={ref}
        className={["bc-stats-band", className].filter(Boolean).join(" ")}
        data-layout={layout}
        data-in-view={inView || reduced ? "" : undefined}
        aria-labelledby={title ? `${id}-title` : undefined}
        aria-label={title ? undefined : "Key numbers"}
      >
        <div className="bc-stats-inner">
          {(title || description) && (
            <header className="bc-stats-header">
              {title && (
                <h2 id={`${id}-title`} className="bc-stats-title">
                  {title}
                </h2>
              )}
              {description && (
                <p className="bc-stats-description">{description}</p>
              )}
            </header>
          )}
          <dl
            ref={list}
            className="bc-stats-grid"
            data-count={Math.min(stats.length, 4)}
            data-visuals={withVisuals ? "" : undefined}
            style={
              {
                "--count": Math.min(stats.length, 4),
                "--draw": `${Math.round(duration * 420)}ms`,
              } as CSSProperties
            }
          >
            {stats.map((stat, index) => (
              <div
                key={`${stat.label}-${index}`}
                className="bc-stats-item"
                style={{ "--i": index } as CSSProperties}
                tabIndex={stat.context ? 0 : undefined}
                data-context={stat.context && stat.detail ? "" : undefined}
              >
                <dt className="bc-stats-label">{stat.label}</dt>
                <dd className="bc-stats-figure">
                  <CountUp
                    stat={stat}
                    run={inView}
                    delay={index * STAGGER}
                    duration={duration}
                    reduced={reduced}
                    locale={locale}
                  />
                </dd>
                {(stat.detail || stat.context) && (
                  <dd className="bc-stats-caption">
                    {stat.detail && (
                      <span className="bc-stats-detail">{stat.detail}</span>
                    )}
                    {stat.context && (
                      <span className="bc-stats-context">{stat.context}</span>
                    )}
                  </dd>
                )}
                {withVisuals && (
                  <dd className="bc-stats-visual" aria-hidden="true">
                    {stat.visual && <Visual visual={stat.visual} />}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </div>
      </section>
    );
  }
);

StatsBand.displayName = "StatsBand";

export default StatsBand;
