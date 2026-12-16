"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { BatteryCharging, Car, Check, MapPin, Pause, Play, PlugZap, Zap } from "lucide-react";

type PreviewProps = { running: boolean };

function StationRadar({ running }: PreviewProps) {
  return (
    <div className="relative grid size-56 place-items-center rounded-full border border-mint/15 bg-brand/5">
      <div className="absolute size-36 rounded-full border border-mint/20" />
      <div className="absolute h-full w-px bg-mint/10" />
      <div className="absolute h-px w-full bg-mint/10" />
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute size-16 rounded-full border border-brand"
          animate={running ? { scale: [1, 3.5], opacity: [0.85, 0] } : { scale: 1, opacity: 0 }}
          transition={running ? { duration: 3, repeat: Infinity, delay: i, ease: "easeOut" } : { duration: 0 }}
        />
      ))}
      {["left-8 top-7", "right-2 top-24", "bottom-7 left-12"].map((position) => (
        <span key={position} className={`absolute ${position} rounded-full bg-body p-2 ring-1 ring-mint/30`}>
          <Zap size={16} className="fill-brand text-brand" />
        </span>
      ))}
      <motion.div
        className="relative rounded-full bg-brand p-4 text-foreground shadow-floating"
        animate={{ scale: running ? [1, 1.13, 1] : 1 }}
        transition={{ duration: running ? 2 : 0, repeat: running ? Infinity : 0 }}
      >
        <MapPin size={30} />
      </motion.div>
    </div>
  );
}

function BookingSlots({ running }: PreviewProps) {
  return (
    <div className="grid grid-cols-3 gap-2 text-sm font-medium tabular-nums">
      {["10:00", "10:30", "11:00"].map((time, i) => (
        <div key={time} className="relative rounded-xl border border-line px-3 py-2.5 text-center text-body">
          {time}
          <motion.span
            className="absolute -inset-px grid place-items-center rounded-xl bg-foreground text-background"
            animate={
              running ? { opacity: [0, 1, 1, 0, 0], y: [0, -5, -5, 0, 0] } : { opacity: i === 1 ? 1 : 0, y: 0 }
            }
            transition={
              running
                ? { duration: 5.4, times: [0, 0.05, 0.3, 0.35, 1], delay: i * 1.8, repeat: Infinity }
                : { duration: 0 }
            }
          >
            {time}
          </motion.span>
        </div>
      ))}
    </div>
  );
}

function TripRoute({ running }: PreviewProps) {
  const path =
    "M30 195 H92 Q115 195 115 172 V150 Q115 128 137 128 H216 Q241 128 241 103 Q241 78 216 78 H130 Q105 78 105 53 Q105 28 130 28 H232";
  return (
    <svg viewBox="0 0 270 225" className="w-full max-w-[280px]" fill="none">
      <path d={path} stroke="currentColor" strokeOpacity=".14" strokeWidth="10" strokeLinecap="round" />
      <motion.path
        d={path}
        stroke="var(--color-brand)"
        strokeWidth="4"
        strokeLinecap="round"
        animate={{ pathLength: running ? [0, 1, 1] : 1 }}
        transition={
          running ? { duration: 5, times: [0, 0.8, 1], repeat: Infinity, ease: "easeInOut" } : { duration: 0 }
        }
      />
      <circle
        cx="30"
        cy="195"
        r="10"
        fill="var(--color-foreground)"
        stroke="var(--color-surface)"
        strokeWidth="4"
      />
      <MapPin x={215} y={0} size={34} fill="var(--color-brand)" />
      {[
        [158, 128],
        [158, 78],
      ].map(([x, y]) => (
        <g key={y} transform={`translate(${x} ${y})`}>
          <circle r="17" fill="var(--color-foreground)" />
          <Zap x={-9} y={-9} size={18} className="fill-brand text-brand" />
        </g>
      ))}
      <text x="49" y="201" fill="currentColor" fontSize="13">
        Start
      </text>
      <text x="157" y="19" fill="currentColor" fontSize="13">
        Finish
      </text>
    </svg>
  );
}

function RangeMeter({ running }: PreviewProps) {
  return (
    <div className="w-full max-w-44">
      <div className="flex items-center justify-center gap-2 text-3xl font-semibold tracking-tight">
        <BatteryCharging className="text-brand-ink" size={32} />
        312 km
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-line">
        <motion.div
          className="h-full w-[86%] origin-left rounded-full bg-brand"
          animate={{ scaleX: running ? [0.2, 1, 1] : 1 }}
          transition={
            running ? { duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" } : { duration: 0 }
          }
        />
      </div>
    </div>
  );
}

function Compatibility({ running }: PreviewProps) {
  return (
    <div className="flex items-center gap-4">
      {[Car, PlugZap, Check].map((Icon, i) => (
        <motion.span
          key={i}
          className="rounded-2xl bg-foreground p-3.5 text-mint"
          animate={running ? { scale: [1, 1.1, 1.1, 1], opacity: [0.35, 1, 1, 0.35] } : { scale: 1, opacity: 1 }}
          transition={
            running
              ? { delay: i * 0.55, duration: 3.6, times: [0, 0.12, 0.58, 0.7], repeat: Infinity }
              : { duration: 0 }
          }
        >
          <Icon size={26} />
        </motion.span>
      ))}
    </div>
  );
}

function ActivityChart({ running }: PreviewProps) {
  return (
    <div className="flex h-20 items-end gap-2.5">
      {[36, 62, 45, 80, 55, 95, 68].map((height, i) => (
        <motion.span
          key={i}
          className="w-4 origin-bottom rounded-md bg-brand"
          style={{ height: height + "%" }}
          animate={{ scaleY: running ? [0.35, 1, 0.35] : 1 }}
          transition={
            running ? { duration: 3, delay: i * 0.18, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }
          }
        />
      ))}
    </div>
  );
}

const cards = [
  {
    title: "Nearby chargers",
    text: "Find stations with open connectors and compare prices before you leave.",
    Preview: StationRadar,
    style: "sm:row-span-2 lg:col-span-2 bg-foreground text-background",
  },
  {
    title: "Slot booking",
    text: "Reserve a time that fits your day.",
    Preview: BookingSlots,
    style: "lg:col-span-2 bg-surface",
  },
  {
    title: "Trip planning",
    text: "See where to stop along your route and how long each charge will take.",
    Preview: TripRoute,
    style: "sm:row-span-2 lg:col-span-2 bg-mint",
  },
  {
    title: "Remaining range",
    text: "Check how far your EV can go before the next stop.",
    Preview: RangeMeter,
    style: "lg:col-span-2 bg-surface",
  },
  {
    title: "Compatible connectors",
    text: "Choose your EV to see chargers that match its plug.",
    Preview: Compatibility,
    style: "lg:col-span-3 bg-lime-wash",
  },
  {
    title: "Charging activity",
    text: "Track monthly energy use and charging costs.",
    Preview: ActivityChart,
    style: "lg:col-span-3 bg-foreground text-background",
  },
];

function FeatureCard({ card, index, animate }: { card: (typeof cards)[number]; index: number; animate: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { amount: 0.2 });
  const { Preview, title, text, style } = card;
  return (
    <motion.article
      ref={ref}
      className={`flex min-w-0 flex-col overflow-hidden rounded-panel border border-line p-5 shadow-panel lg:p-7 ${style}`}
      initial={false}
      whileInView={
        animate ? { opacity: [0, 1], y: [28, 0], transition: { duration: 0.5, delay: index * 0.07 } } : undefined
      }
      viewport={{ once: true }}
      whileHover={animate ? { scale: 1.015 } : undefined}
    >
      <div aria-hidden className="grid min-h-24 flex-1 place-items-center py-2">
        <Preview running={animate && visible} />
      </div>
      <h3 className="mt-4 text-xl font-bold tracking-tight lg:text-2xl">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed opacity-80 lg:text-base">{text}</p>
    </motion.article>
  );
}

export default function FeatureBentoGrid() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="feature-grid-heading" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="mb-9 flex items-center justify-between gap-4">
        <h2 id="feature-grid-heading" className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Charging tools <span className="text-brand-heading">at a glance</span>
        </h2>
        <button
          type="button"
          aria-label={paused ? "Play animations" : "Pause animations"}
          onClick={() => setPaused((value) => !value)}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-surface hover:bg-mint motion-reduce:hidden"
        >
          {paused ? <Play size={18} /> : <Pause size={18} />}
        </button>
      </div>
      <div className="grid grid-flow-row-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 sm:auto-rows-[minmax(14rem,auto)]">
        {cards.map((card, index) => (
          <FeatureCard key={card.title} card={card} index={index} animate={!reduced && !paused} />
        ))}
      </div>
    </section>
  );
}
