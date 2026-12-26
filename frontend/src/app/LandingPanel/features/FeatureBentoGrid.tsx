"use client";

import { useRef } from "react";
import { getCardClassName } from "@/components/Card/Card";
import Container from "@/components/Container/Container";
import TimelineContent from "@/components/TimelineContent/TimelineContent";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { BatteryCharging, Car, Check, MapPin, PlugZap, Zap } from "lucide-react";
import { featureBentoGrid } from "@/content/LandingPanel/Features/featureBentoGrid";

type PreviewProps = { running: boolean };

function StationRadar({ running }: PreviewProps) {
  return (
    <div className="relative grid size-56 place-items-center max-sm:[zoom:0.6] max-[368px]:[zoom:0.48] rounded-full border border-mint/15 bg-brand/5">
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
    <div className="grid w-full max-w-36 grid-cols-3 gap-1 text-[10px] font-medium tabular-nums sm:w-auto sm:max-w-none sm:gap-2 sm:text-copy">
      {featureBentoGrid.slots.map((time, i) => (
        <div key={time} className="relative rounded-xl border border-line py-2.5 text-center text-body sm:px-3">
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
    <svg viewBox="0 0 270 225" className="w-full max-w-36 sm:max-w-[280px]" fill="none">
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
        {featureBentoGrid.start}
      </text>
      <text x="157" y="19" fill="currentColor" fontSize="13">
        {featureBentoGrid.finish}
      </text>
    </svg>
  );
}

function RangeMeter({ running }: PreviewProps) {
  return (
    <div className="w-full max-w-44">
      <div className="flex items-center justify-center gap-1 text-xl font-semibold tracking-tight sm:gap-2 sm:text-3xl">
        <BatteryCharging className="text-brand-ink max-sm:size-6" size={32} />
        {featureBentoGrid.range}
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
    <div className="flex items-center gap-1 sm:gap-4">
      {[Car, PlugZap, Check].map((Icon, i) => (
        <motion.span
          key={i}
          className="rounded-2xl bg-foreground p-1.5 text-mint sm:p-3.5"
          animate={running ? { scale: [1, 1.1, 1.1, 1], opacity: [0.35, 1, 1, 0.35] } : { scale: 1, opacity: 1 }}
          transition={
            running
              ? { delay: i * 0.55, duration: 3.6, times: [0, 0.12, 0.58, 0.7], repeat: Infinity }
              : { duration: 0 }
          }
        >
          <Icon size={26} className="max-sm:size-5" />
        </motion.span>
      ))}
    </div>
  );
}

function ActivityChart({ running }: PreviewProps) {
  return (
    <div className="flex h-20 items-end gap-1 sm:gap-2.5">
      {featureBentoGrid.activity.map((height, i) => (
        <motion.span
          key={i}
          className="w-3 origin-bottom rounded-md bg-brand sm:w-4"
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

const previews = {
  stationRadar: {
    Preview: StationRadar,
    style: "sm:row-span-2 lg:col-span-2 bg-foreground text-background",
  },
  bookingSlots: {
    Preview: BookingSlots,
    style: "lg:col-span-2 bg-surface",
  },
  tripRoute: {
    Preview: TripRoute,
    style: "sm:row-span-2 lg:col-span-2 bg-mint",
  },
  rangeMeter: {
    Preview: RangeMeter,
    style: "lg:col-span-2 bg-surface",
  },
  compatibility: {
    Preview: Compatibility,
    style: "lg:col-span-3 bg-lime-wash",
  },
  activityChart: {
    Preview: ActivityChart,
    style: "lg:col-span-3 bg-foreground text-background",
  },
} as const;

const cards = featureBentoGrid.cards.map((card) => ({ ...card, ...previews[card.id] }));

function FeaturePreview({ Preview }: { Preview: (typeof cards)[number]["Preview"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.2 });
  const reduced = useReducedMotion();

  return (
    <div ref={ref} aria-hidden className="grid min-h-24 place-items-center py-2 max-sm:h-32 sm:flex-1">
      <Preview running={visible && !reduced} />
    </div>
  );
}

export default function FeatureBentoGrid() {
  return (
    <Container as="section" gutter="lg" aria-label={featureBentoGrid.heading} className="py-16 lg:py-24">
      <TimelineContent
        as="h2"
        rootMargin="0px 0px -96px 0px"
        className="mb-9 text-h1 sm:max-lg:text-h2 font-bold tracking-tight motion-reduce:transition-none"
      >
        {featureBentoGrid.heading} <span className="text-brand-heading">{featureBentoGrid.highlight}</span>
      </TimelineContent>
      <div className="grid grid-flow-row-dense grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-6 sm:auto-rows-[minmax(14rem,auto)]">
        {cards.map(({ Preview, title, text, style }, index) => (
          <TimelineContent
            key={title}
            as="article"
            rootMargin="0px 0px -96px 0px"
            animationNum={index % 3}
            className={getCardClassName({
              variant: "outlined",
              size: "sm",
              className: `flex min-w-0 flex-col overflow-hidden motion-reduce:transition-none ${style}`,
            })}
          >
            <FeaturePreview Preview={Preview} />
            <h3 className="mt-2 text-description sm:text-h5 lg:text-h4 font-bold tracking-tight sm:mt-4">{title}</h3>
            <p className="mt-1 text-caption sm:text-copy lg:text-paragraph leading-relaxed opacity-80">{text}</p>
          </TimelineContent>
        ))}
      </div>
    </Container>
  );
}
