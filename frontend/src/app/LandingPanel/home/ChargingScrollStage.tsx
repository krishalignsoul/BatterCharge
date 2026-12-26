"use client";

import { chargingScrollStage } from "@/content/LandingPanel/Home/chargingScrollStage";
import Image from "next/image";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(useGSAP, ScrollTrigger, MotionPathPlugin);

const IS_DEV = process.env.NODE_ENV === "development";
const ANCHOR_STORAGE_KEY = "battercharge_anchors_v1";

type Point = { x: number; y: number };

const S_ROUTE_CONFIG = {
  desktop: {
    leftSwingVw: 0.06,
    rightSwingVw: 0.94,
    dropRatio: 0.62,
    sagPx: 64,
  },
  // Below this width, sweep left sooner so the cable clears the partner heading.
  compact: {
    maxWidthPx: 1400,
    dropRatio: 0.3,
    sagPx: 16,
  },
  mobile: {
    // Distance from each screen edge, inside the gutter beside the headings.
    lanePx: 16,
    dropRatio: 0.6,
    sagPx: 32,
  },
  mobileBreakpointPx: 768,
  guideStroke: "var(--color-brand)",
  guideDash: "6 6",
  guideOpacity: 0.24,
  scrub: 1.25,
} as const;

const DEFAULT_TIP_PCT: Point = { x: 82.4, y: 30.3 };
const DEFAULT_CABLE_PCT: Point = { x: 36.1, y: 68.1 };
const FRONT_CABLE_PCT: Point = { x: 49.9, y: 86.5 };
const FRONT_HEIGHT_RATIO = 0.76;
// Visible width of the front view compared with the side view.
const FRONT_WIDTH_RATIO = 0.38;
// Share of the scroll spent turning between the side and front views.
const TURN_RAMP = 0.03;
const TURN_VERTICAL_LIMIT = 0.26;

// Resting shape of the station cable, as evenly spaced points in % of the station
// image. Solved as a hanging elastic cable of fixed length, clamped along the outlet
// and the gun boot, so it hangs in the same rounded loop as the photographed cable.
const DOCKED_HANG = [
  [13.0, 23.5], [9.1, 25.6], [7.0, 28.8], [5.9, 32.2], [5.1, 35.7], [4.3, 39.1], [3.6, 42.5],
  [2.9, 46.0], [2.1, 49.4], [1.3, 52.9], [0.5, 56.3], [-0.5, 59.7], [-1.5, 63.1], [-2.6, 66.5],
  [-3.8, 69.9], [-5.0, 73.3], [-6.1, 76.7], [-7.0, 80.1], [-7.3, 83.6], [-6.7, 87.0], [-4.5, 90.1],
  [-0.5, 92.4], [4.5, 92.9], [9.2, 91.5], [12.4, 88.7], [13.8, 85.4], [14.0, 81.9], [13.6, 78.5],
  [12.8, 75.0], [12.1, 71.6], [11.7, 68.1], [12.0, 64.7], [13.6, 61.4],
];
// The same cable once the gun has turned to face left and its boot points right.
const TURNED_HANG = [
  [13.0, 23.5], [9.1, 25.7], [7.1, 28.9], [6.1, 32.3], [5.4, 35.7], [4.8, 39.2], [4.2, 42.6],
  [3.7, 46.1], [3.0, 49.5], [2.4, 53.0], [1.7, 56.4], [0.9, 59.9], [0.1, 63.3], [-0.7, 66.7],
  [-1.6, 70.2], [-2.5, 73.6], [-3.3, 77.0], [-3.7, 80.5], [-3.6, 84.0], [-2.5, 87.3], [0.1, 90.3],
  [4.3, 92.3], [9.5, 92.7], [14.1, 91.2], [17.4, 88.5], [19.0, 85.3], [19.5, 81.8], [19.1, 78.3],
  [18.4, 74.9], [17.4, 71.5], [16.3, 68.1], [15.1, 64.7], [13.6, 61.4],
];
// Share of the route over which the resting loop is pulled out straight.
const SLACK_RELEASE = 0.16;
const HANG_ORIGIN: Point = { x: 6.5, y: 27 };

// Cable diameter as a share of the station image width, matching the photographed cable.
const CABLE_DIAMETER = 14.6 / 534;
const CABLE_SHADE_ANGLES = 128;
const DEFAULT_PORT_PCT: Point = { x: 91.55, y: 33.1 };
const DEFAULT_FINAL_ROT = -12;
const DEFAULT_FINAL_SCALE_FACTOR = 1; // multiplier on responsive base scale


type StoredCalibration = {
  tip?: Point;
  cable?: Point;
  port?: Point;
  finalRot?: number;
  finalScaleFactor?: number;
};

function readStoredCalibration(): StoredCalibration {
  if (IS_DEV && typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(ANCHOR_STORAGE_KEY);
      if (raw) {
        return (JSON.parse(raw) as StoredCalibration) ?? {};
      }
    } catch {
      // ignore invalid localStorage
    }
  }
  return {};
}

function readStoredAnchor(key: "tip" | "cable" | "port", fallback: Point): Point {
  const parsed = readStoredCalibration();
  const pt = parsed?.[key];
  if (pt?.x != null && pt?.y != null) {
    return pt;
  }
  return fallback;
}

function readStoredNumber(
  key: "finalRot" | "finalScaleFactor",
  fallback: number
): number {
  const parsed = readStoredCalibration();
  const val = parsed?.[key];
  return typeof val === "number" && Number.isFinite(val) ? val : fallback;
}

function buildSRouteFromWaypoints(
  stageWidth: number,
  wp1Station: Point,
  partnerSectionTop: number,
  wp2PartnerFirstRow: Point,
  teslaSectionTop: number,
  wp4CarPort: Point
): string {
  const isMobile = stageWidth < S_ROUTE_CONFIG.mobileBreakpointPx;
  const { desktop, compact, mobile } = S_ROUTE_CONFIG;
  const { dropRatio, sagPx } = isMobile
    ? mobile
    : stageWidth < compact.maxWidthPx
      ? compact
      : desktop;
  const leftX = isMobile ? mobile.lanePx : stageWidth * desktop.leftSwingVw;
  const rightX = isMobile
    ? stageWidth - mobile.lanePx
    : stageWidth * desktop.rightSwingVw;

  // 4 DOM-derived waypoints: Right (station) -> Left (first partner row) -> Right (Tesla section start) -> Down (Car port)
  const wp1 = wp1Station;
  const wp2: Point = {
    x: leftX,
    y: wp2PartnerFirstRow.y,
  };
  // On phones, reach the gutter above the heading and drop straight past it.
  const laneTop: Point = {
    x: leftX,
    y: isMobile ? Math.min(partnerSectionTop + 24, wp2.y) : wp2.y,
  };
  const wp3: Point = {
    x: rightX,
    y: teslaSectionTop,
  };
  const wp4 = wp4CarPort;

  const dy12 = Math.max(80, laneTop.y - wp1.y);
  const dy23 = Math.max(80, wp3.y - wp2.y);
  const dy34 = Math.max(80, wp4.y - wp3.y);

  // Segment 1 (wp1 -> wp2): natural gravity sag dropping smoothly out before sweeping left
  // On phones, drop straight first: the slack needs room to unroll before the screen edge.
  const c1: Point = {
    x: wp1.x - (isMobile ? 0 : stageWidth * 0.12),
    y: wp1.y + dy12 * dropRatio + sagPx,
  };
  const c6: Point = {
    x: isMobile
      ? Math.min(wp4.x + stageWidth * 0.07, stageWidth - 12)
      : wp4.x + stageWidth * 0.11,
    y: wp4.y - dy34 * (isMobile ? 0.2 : 0.08),
  };

  // Round each end independently so a wider logo grid cannot pinch the turns.
  const radius = Math.min(dy23 / 2, (wp3.x - wp2.x) * 0.28);
  const handle = (4 / 3) * Math.tan(Math.PI / 8) * radius;
  const entry = Math.sqrt((2 / 3) * radius * Math.abs(c1.x - wp2.x));
  const exit = Math.sqrt((2 / 3) * radius * Math.abs(wp3.x - c6.x));
  const c2 = {
    x: laneTop.x,
    y: laneTop.y - (isMobile ? dy12 * 0.25 : Math.min(entry, dy12 * 0.55)),
  };
  const c5 = {
    x: wp3.x,
    y: wp3.y + (isMobile ? dy34 * 0.65 : Math.min(exit, dy34 * 0.65)),
  };
  const left = { x: wp2.x + radius, y: wp2.y + radius };
  const right = { x: wp3.x - radius, y: wp3.y - radius };
  const bridge = (right.x - left.x) / 3;
  const point = ({ x, y }: Point) => `${x.toFixed(2)} ${y.toFixed(2)}`;

  return [
    `M ${point(wp1)}`,
    `C ${point(c1)} ${point(c2)} ${point(laneTop)}`,
    ...(laneTop.y < wp2.y
      ? [
          `C ${laneTop.x} ${laneTop.y + (wp2.y - laneTop.y) / 3} ${wp2.x} ${wp2.y - (wp2.y - laneTop.y) / 3} ${point(wp2)}`,
        ]
      : []),
    `C ${wp2.x} ${wp2.y + handle} ${left.x - handle} ${left.y} ${point(left)}`,
    `C ${left.x + bridge} ${left.y} ${right.x - bridge} ${right.y} ${point(right)}`,
    `C ${right.x + handle} ${right.y} ${wp3.x} ${wp3.y - handle} ${point(wp3)}`,
    `C ${point(c5)} ${point(c6)} ${point(wp4)}`,
  ].join(" ");
}

function buildCableLoop(
  origin: Point,
  tail: Point,
  width: number,
  height: number,
  stretch: number,
  routeBlend: number,
  controls: number[]
): string {
  // Keep slack below the handle while it comes out of the socket.
  // As the handle travels left, the return leg flattens behind it.
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;
  const drop = tail.y - origin.y;
  const reach = origin.x - tail.x;
  // Retain both control points of the split route once the slack is gone.
  // Moving only the start preserves the slope and curvature at the join.
  const firstX = mix(
    mix(tail.x - width * 0.29, origin.x - reach * 0.42, stretch ** 3),
    controls[2],
    routeBlend
  );
  const firstY = mix(
    origin.y + mix(height * 0.98, drop * 0.24, stretch),
    controls[3],
    routeBlend
  );
  const lastX = mix(
    tail.x + mix(width * 0.05, -width * 0.04, stretch),
    controls[4],
    routeBlend
  );
  const lastY = mix(
    tail.y + height * mix(0.29, -0.10, stretch),
    controls[5],
    routeBlend
  );
  // Curve out from behind the cabinet and follow the loop's changing tangent.
  const dx = firstX - origin.x;
  const dy = firstY - origin.y;
  const handle = (width * 0.03) / Math.max(1, Math.hypot(dx, dy));
  const exitY = origin.y - height * 0.035;
  return `M ${origin.x + width * 0.065} ${exitY}
    C ${origin.x + width * 0.025} ${exitY} ${origin.x - dx * handle} ${origin.y - dy * handle} ${origin.x} ${origin.y}
    C ${firstX} ${firstY} ${lastX} ${lastY} ${tail.x} ${tail.y}`;
}

type CableSample = Point & { dx: number; dy: number; at: number };

// Sample a path with its running length. Equal steps of t are not equal distances.
function sampleCable(pathD: string): CableSample[] {
  const seg = MotionPathPlugin.getRawPath(pathD)[0];
  const samples: CableSample[] = [];
  if (!seg?.length) return samples;
  let length = 0;
  for (let i = 0; i + 7 < seg.length; i += 6) {
    const [x0, y0, x1, y1, x2, y2, x3, y3] = seg.slice(i, i + 8);
    const hull =
      Math.hypot(x1 - x0, y1 - y0) + Math.hypot(x2 - x1, y2 - y1) + Math.hypot(x3 - x2, y3 - y2);
    if (hull <= 0.01) continue;
    const divisions = Math.max(4, Math.ceil(hull / 2));
    for (let k = 0; k <= divisions; k++) {
      const t = k / divisions;
      const u = 1 - t;
      const a = u * u;
      const b = 2 * u * t;
      const c = t * t;
      const dx = a * (x1 - x0) + b * (x2 - x1) + c * (x3 - x2);
      const dy = a * (y1 - y0) + b * (y2 - y1) + c * (y3 - y2);
      const speed = Math.hypot(dx, dy);
      if (speed < 0.001) continue;
      const x = a * u * x0 + 3 * a * t * x1 + 3 * u * c * x2 + c * t * x3;
      const y = a * u * y0 + 3 * a * t * y1 + 3 * u * c * y2 + c * t * y3;
      const previous = samples[samples.length - 1];
      if (previous) length += Math.hypot(x - previous.x, y - previous.y);
      samples.push({ x, y, dx: dx / speed, dy: dy / speed, at: length });
    }
  }
  return samples;
}

// Visit evenly spaced points along the samples, from the start up to `end`.
function walkCable(
  samples: CableSample[],
  end: number,
  count: number,
  visit: (sample: CableSample, index: number) => void
) {
  let next = 1;
  for (let k = 0; k <= count; k++) {
    const at = (end * k) / count;
    while (next < samples.length - 1 && samples[next].at < at) next++;
    const from = samples[next - 1];
    const to = samples[next];
    const t = to.at > from.at ? (at - from.at) / (to.at - from.at) : 0;
    const dx = from.dx + (to.dx - from.dx) * t;
    const dy = from.dy + (to.dy - from.dy) * t;
    const norm = Math.hypot(dx, dy) || 1;
    visit(
      {
        x: from.x + (to.x - from.x) * t,
        y: from.y + (to.y - from.y) * t,
        dx: dx / norm,
        dy: dy / norm,
        at,
      },
      k
    );
  }
}

function smoothPath(points: Point[]): string {
  const at = (i: number) => points[Math.min(points.length - 1, Math.max(0, i))];
  const n = (v: number) => v.toFixed(2);
  let d = `M ${n(points[0].x)} ${n(points[0].y)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += ` C ${n(p1.x + (p2.x - p0.x) / 6)} ${n(p1.y + (p2.y - p0.y) / 6)} ${n(p2.x - (p3.x - p1.x) / 6)} ${n(p2.y - (p3.y - p1.y) / 6)} ${n(p2.x)} ${n(p2.y)}`;
  }
  return d;
}

// Narrow the whole loop towards the line between its ends until it clears the left
// screen edge. Scaling every point alike keeps the bend round on phones.
function keepOnScreen(points: Point[]): Point[] {
  const edge = 13;
  const last = points.length - 1;
  const lineX = (i: number) => points[0].x + ((points[last].x - points[0].x) * i) / last;
  let scale = 1;
  points.forEach(({ x }, i) => {
    const line = lineX(i);
    if (x < edge && line > edge) scale = Math.min(scale, (line - edge) / (line - x));
  });
  if (scale === 1) return points;
  return points.map(({ x, y }, i) => ({ x: lineX(i) + (x - lineX(i)) * scale, y }));
}

// Describe a path as equal steps, each with its length and continuous direction.
function cableSteps(pathD: string, count: number): { angle: number; step: number }[] {
  const samples = sampleCable(pathD);
  const steps: { angle: number; step: number }[] = [];
  let previous: Point | null = null;
  let angle = Math.PI;
  walkCable(samples, samples[samples.length - 1].at, count, ({ x, y }) => {
    if (previous) {
      const turn = Math.atan2(y - previous.y, x - previous.x) - angle;
      angle += turn - Math.PI * 2 * Math.round(turn / (Math.PI * 2));
      steps.push({ angle, step: Math.hypot(x - previous.x, y - previous.y) });
    }
    previous = { x, y };
  });
  return steps;
}

// Ease from the resting hang (stretch 0) to the pulled-out cable (stretch 1).
function buildHangingCable(
  pulledD: string,
  origin: Point,
  tail: Point,
  width: number,
  height: number,
  turned: number,
  stretch: number
): string {
  if (stretch >= 1) return pulledD;
  const last = DOCKED_HANG.length - 1;
  const hang = DOCKED_HANG.map(([x, y], i) => ({
    x: origin.x + ((x + (TURNED_HANG[i][0] - x) * turned - HANG_ORIGIN.x) / 100) * width,
    y: origin.y + ((y + (TURNED_HANG[i][1] - y) * turned - HANG_ORIGIN.y) / 100) * height,
  }));
  // Follow the gun with the free end while the outlet end stays put.
  const shiftX = tail.x - hang[last].x;
  const shiftY = tail.y - hang[last].y;
  hang.forEach((point, i) => {
    point.x += (shiftX * i) / last;
    point.y += (shiftY * i) / last;
  });
  if (stretch <= 0) return smoothPath(keepOnScreen(hang));
  const hangD = smoothPath(hang);

  // Blend how far the cable bends at each step instead of where it is, so the loop
  // unrolls evenly. Blending positions would fold the last of the slack into a hairpin.
  const count = 60;
  const hangSteps = cableSteps(hangD, count);
  const pulledSteps = cableSteps(pulledD, count);
  const points: Point[] = [{ x: hang[0].x, y: hang[0].y }];
  for (let i = 0; i < count; i++) {
    const angle = hangSteps[i].angle + (pulledSteps[i].angle - hangSteps[i].angle) * stretch;
    const step = hangSteps[i].step + (pulledSteps[i].step - hangSteps[i].step) * stretch;
    points.push({
      x: points[i].x + Math.cos(angle) * step,
      y: points[i].y + Math.sin(angle) * step,
    });
  }
  const missX = tail.x - points[count].x;
  const missY = tail.y - points[count].y;
  return smoothPath(
    keepOnScreen(
      points.map(({ x, y }, i) => ({ x: x + (missX * i) / count, y: y + (missY * i) / count }))
    )
  );
}

// Pre-shade a glossy black cable for every direction it can run in: one row per
// direction, one column across its width. The light stays at the upper left whichever
// way the cable bends, with a soft reflection on its right, as in the station photo.
function createCableShading(diameter: number): HTMLCanvasElement | null {
  const canvas = document.createElement("canvas");
  const width = Math.ceil(diameter) + 2;
  canvas.width = width;
  canvas.height = CABLE_SHADE_ANGLES;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const image = ctx.createImageData(width, CABLE_SHADE_ANGLES);
  const radius = diameter / 2;
  const glow = (distance: number, spread: number) => Math.exp(-((distance / spread) ** 2));

  for (let row = 0; row < CABLE_SHADE_ANGLES; row++) {
    const angle = (row / CABLE_SHADE_ANGLES) * Math.PI * 2;
    // Screen direction of the cable's cross-section, from its left column to its right.
    const normalX = -Math.sin(angle);
    const normalY = Math.cos(angle);
    const key = Math.max(-0.8, Math.min(0.8, normalX * -0.65 + normalY * -0.85));
    const keyLight = 48 + 160 * Math.max(0, Math.abs(key) - 0.4);
    for (let column = 0; column < width; column++) {
      const offset = column + 0.5 - width / 2;
      const across = offset / radius;
      const reflection = 56 * normalX ** 2 * glow(across - 0.74 * Math.sign(normalX), 0.24);
      const value = 17 + keyLight * glow(across - key, 0.32) + reflection;
      const i = (row * width + column) * 4;
      image.data[i] = image.data[i + 1] = image.data[i + 2] = Math.min(255, value);
      // Fade out just inside the edge, where a plain stroke gives a cleaner outline.
      image.data[i + 3] = 255 * Math.max(0, Math.min(1, (radius - Math.abs(offset)) / 1.5));
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

function getAnchorCenter(stage: HTMLElement, name: string): Point | null {
  const el = stage.querySelector<HTMLElement>(
    `[data-charging-anchor="${name}"]`
  );
  if (!el) return null;
  const stageRect = stage.getBoundingClientRect();
  const rect = el.getBoundingClientRect();
  return {
    x: rect.left - stageRect.left + rect.width / 2,
    y: rect.top - stageRect.top + rect.height / 2,
  };
}

function getLocalOffsetFromPct(
  pct: Point,
  w: number,
  h: number,
  rotationDeg: number,
  scale: number,
  dir: number
): Point {
  const dx = ((pct.x - 50) / 100) * w * scale * dir;
  const dy = ((pct.y - 50) / 100) * h * scale;
  const rad = (rotationDeg * Math.PI) / 180;
  return {
    x: dx * Math.cos(rad) - dy * Math.sin(rad),
    y: dx * Math.sin(rad) + dy * Math.cos(rad),
  };
}

export default function ChargingScrollStage({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cableCanvasRef = useRef<HTMLCanvasElement>(null);
  const cableSvgRef = useRef<SVGSVGElement>(null);
  const gunRef = useRef<HTMLDivElement>(null);
  const gunSideImgRef = useRef<HTMLImageElement>(null);
  const gunFrontImgRef = useRef<HTMLImageElement>(null);
  const gunTipRef = useRef<HTMLSpanElement>(null);
  const gunCableRef = useRef<HTMLSpanElement>(null);
  const motionSvgPathRef = useRef<SVGPathElement>(null);
  const revealMaskId = useId();
  const revealPathRef = useRef<SVGPathElement>(null);
  const cablePulseRef = useRef<SVGPathElement>(null);
  const debugLineRef = useRef<SVGLineElement>(null);
  const debugDistLabelRef = useRef<HTMLSpanElement>(null);
  const applyProgressRef = useRef<((p: number) => void) | null>(null);

  const showAnchorEditor = false;
  const previewProgress: number | null = null;
  const [tipPct] = useState<Point>(() =>
    readStoredAnchor("tip", DEFAULT_TIP_PCT)
  );
  const [cablePct] = useState<Point>(() =>
    readStoredAnchor("cable", DEFAULT_CABLE_PCT)
  );
  const [portPct, setPortPct] = useState<Point>(() =>
    readStoredAnchor("port", DEFAULT_PORT_PCT)
  );
  const [finalRot] = useState<number>(() =>
    readStoredNumber("finalRot", DEFAULT_FINAL_ROT)
  );
  const [finalScaleFactor] = useState<number>(() =>
    readStoredNumber("finalScaleFactor", DEFAULT_FINAL_SCALE_FACTOR)
  );

  useEffect(() => {
    if (!IS_DEV) return;

    const onPortChange = (e: Event) => {
      const detail = (e as CustomEvent<Point>).detail;
      if (detail?.x != null && detail?.y != null) {
        setPortPct(detail);
      }
    };
    window.addEventListener("charging-port-anchor-change", onPortChange);
    return () => {
      window.removeEventListener("charging-port-anchor-change", onPortChange);
    };
  }, []);

  useEffect(() => {
    if (!IS_DEV) return;
    window.dispatchEvent(
      new CustomEvent("charging-anchor-debug-toggle", {
        detail: { active: false },
      })
    );
  }, []);

  useGSAP(
    () => {
      const stage = stageRef.current;
      const gun = gunRef.current;
      const gunSideImg = gunSideImgRef.current;
      const gunFrontImg = gunFrontImgRef.current;
      const motionPathEl = motionSvgPathRef.current;
      if (!stage || !gun || !motionPathEl) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      let scrollTrigger: ScrollTrigger | null = null;
      let latestProgress = prefersReducedMotion ? 1 : (previewProgress ?? 0);
      // Ease the drawn position towards the scroll position. This lives outside
      // setupAnimation so a resize mid-scroll does not cut the motion short.
      const tracker = { p: latestProgress };
      const followScroll = gsap.quickTo(tracker, "p", {
        duration: S_ROUTE_CONFIG.scrub,
        ease: "expo",
        onUpdate: () => applyProgressRef.current?.(tracker.p),
      });

      let shading: { diameter: number; canvas: HTMLCanvasElement } | null = null;

      const drawCable = (cableD: string, stationW: number) => {
        const canvas = cableCanvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = Math.round((stage.clientWidth || 1) * dpr);
        const targetH = Math.round((stage.clientHeight || 1) * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, targetW, targetH);

        const diameter = Math.max(7.5, stationW * CABLE_DIAMETER) * dpr;
        if (shading?.diameter !== diameter) {
          const shaded = createCableShading(diameter);
          if (!shaded) return;
          shading = { diameter, canvas: shaded };
        }
        const { canvas: shaded } = shading;

        const samples = sampleCable(cableD);
        if (samples.length < 2) return;
        // Run a little way into the boot so no cut end shows below it.
        const end = samples[samples.length - 1];
        const tuck = (diameter / dpr) * 0.6;
        samples.push({
          ...end,
          x: end.x + end.dx * tuck,
          y: end.y + end.dy * tuck,
          at: end.at + tuck,
        });

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.beginPath();
        samples.forEach(({ x, y }) => ctx.lineTo(x, y));
        ctx.lineWidth = diameter / dpr;
        ctx.lineJoin = "round";
        ctx.strokeStyle = "#262626";
        ctx.stroke();

        const length = end.at + tuck;
        const slice = 4 * dpr;
        walkCable(samples, length, Math.max(1, Math.ceil(length / 1.5)), ({ x, y, dx, dy }) => {
          const turn = Math.atan2(dy, dx) / (Math.PI * 2);
          const row = Math.round((turn + 1) * CABLE_SHADE_ANGLES) % CABLE_SHADE_ANGLES;
          // Columns run across the cable and rows run along it.
          ctx.setTransform(-dy, dx, dx, dy, x * dpr, y * dpr);
          ctx.drawImage(shaded, 0, row, shaded.width, 1, -shaded.width / 2, -slice / 2, shaded.width, slice);
        });
      };

      const setupAnimation = () => {
        scrollTrigger?.kill();
        scrollTrigger = null;

        const holster = getAnchorCenter(stage, "gun-holster");
        const port = getAnchorCenter(stage, "car-port");
        const origin = getAnchorCenter(stage, "station-cable");
        const dockedCablePt = getAnchorCenter(stage, "docked-cable");
        const dockedGunEl = stage.querySelector<HTMLElement>(
          '[data-charging-layer="docked-gun"]'
        );
        const dockedShadowEl = stage.querySelector<HTMLElement>(
          '[data-charging-layer="docked-shadow"]'
        );
        if (!holster || !port || !origin) return;

        const holsterEl = stage.querySelector<HTMLElement>(
          '[data-charging-anchor="gun-holster"]'
        );
        const stationBox = holsterEl?.parentElement;
        const stationW = stationBox?.clientWidth || 390;
        const stationH = stationBox?.clientHeight || 570;

        const gunW = gun.offsetWidth || 88;
        const gunH = gun.offsetHeight || 84;

        // Match right-side gun size & seating angle inside the left station socket
        const dockedRot = -12;
        const dockedScale = (stationW * 0.21) / gunW;
        const dockedNozzleOff = getLocalOffsetFromPct(
          tipPct,
          gunW,
          gunH,
          dockedRot,
          dockedScale,
          1
        );
        const seatedCenterX = holster.x - dockedNozzleOff.x;
        const seatedCenterY = holster.y - dockedNozzleOff.y;

        const tailAnchor = getLocalOffsetFromPct(
          cablePct,
          gunW,
          gunH,
          dockedRot,
          dockedScale,
          1
        );
        // Seat animated gun's cable boot on the pulled-out docked boot so handoff has zero jump
        const dockedRad = (dockedRot * Math.PI) / 180;
        const pullShiftX = -12;
        const pullShiftY = 2;
        const detachedCenterX = dockedCablePt
          ? dockedCablePt.x + pullShiftX - tailAnchor.x
          : seatedCenterX - Math.cos(dockedRad) * 14;
        const detachedCenterY = dockedCablePt
          ? dockedCablePt.y + pullShiftY - tailAnchor.y
          : seatedCenterY - Math.sin(dockedRad) * 14;

        const finalScale =
          Math.max(0.52, Math.min(0.66, stage.clientWidth / 1680)) *
          finalScaleFactor;
        const finalNozzleOff = getLocalOffsetFromPct(
          tipPct,
          gunW,
          gunH,
          finalRot,
          finalScale,
          -1
        );

        // Approach center: gun-tip-anchor touches charging-port-anchor (0px gap)
        const approachCenterX = port.x - finalNozzleOff.x;
        const approachCenterY = port.y - finalNozzleOff.y;

        // First compute start-of-curve tangent angle using a provisional start tail
        const provisionalTail = getLocalOffsetFromPct(
          cablePct,
          gunW,
          gunH,
          dockedRot,
          dockedScale,
          1
        );
        const provisionalStartTail = {
          x: detachedCenterX + provisionalTail.x,
          y: detachedCenterY + provisionalTail.y,
        };
        const approachTail = getLocalOffsetFromPct(
          cablePct,
          gunW,
          gunH,
          finalRot,
          finalScale,
          -1
        );
        const approachTailWorld = {
          x: approachCenterX + approachTail.x,
          y: approachCenterY + approachTail.y,
        };

        // Match both ends of the mirrored station gun at the car handoff.
        const carTip = tipPct;
        const carBoot = cablePct;
        const dx = approachTailWorld.x - port.x;
        const dy = approachTailWorld.y - port.y;
        const bootX = carTip.x - carBoot.x;
        const bootY = carBoot.y - carTip.y;
        const handoffRot = (Math.atan2(dy, dx) - Math.atan2(bootY, bootX)) * 180 / Math.PI;
        const carScale = Math.hypot(dx, dy) * 100 / (gunH * Math.hypot(bootX, bootY));

        const socketSize = gunW * finalScale;

        const evReadyHeading =
          getAnchorCenter(stage, "ev-ready-heading") ?? {
            x: stage.clientWidth * 0.5,
            y: holster.y + 520,
          };
        const partnerFirstRow =
          getAnchorCenter(stage, "partner-first-row") ?? {
            x: stage.clientWidth * 0.5,
            y: evReadyHeading.y + 240,
          };

        const partnerSection = stage
          .querySelector<HTMLElement>('[data-charging-anchor="ev-ready-heading"]')
          ?.closest("section");
        const partnerSectionTop = partnerSection
          ? partnerSection.getBoundingClientRect().top - stage.getBoundingClientRect().top
          : evReadyHeading.y - 120;

        const teslaSection = stage.querySelector<HTMLElement>(
          '[data-charging-anchor="tesla-section"]'
        );
        if (!teslaSection) return;
        const teslaSectionTop =
          teslaSection.getBoundingClientRect().top - stage.getBoundingClientRect().top;

        const provisionalD = buildSRouteFromWaypoints(
          stage.clientWidth,
          provisionalStartTail,
          partnerSectionTop,
          partnerFirstRow,
          teslaSectionTop,
          approachTailWorld
        );
        motionPathEl.setAttribute("d", provisionalD);
        const p0 = motionPathEl.getPointAtLength(0);
        const p1 = motionPathEl.getPointAtLength(8);
        const startTangent =
          (Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180) / Math.PI;
        const startCurveRot = Math.max(
          -30,
          Math.min(30, Math.sin((startTangent * Math.PI) / 180) * -28)
        );

        const curveStartTailWorld = {
          x: provisionalStartTail.x,
          y: provisionalStartTail.y,
        };

        const travelD = buildSRouteFromWaypoints(
          stage.clientWidth,
          curveStartTailWorld,
          partnerSectionTop,
          partnerFirstRow,
          teslaSectionTop,
          approachTailWorld
        );
        motionPathEl.setAttribute("d", travelD);
        const route = MotionPathPlugin.getRawPath(travelD);
        MotionPathPlugin.cacheRawPathMeasurements(route);
        // Keep the split within the first cubic, even on narrow screens.
        const [x0, y0, , , , , x1, y1] = route[0];
        const firstChord = Math.hypot(x1 - x0, y1 - y0);
        const joinT = Math.min(
          0.22,
          Math.min(stationH * 0.95, firstChord * 0.8) / motionPathEl.getTotalLength()
        );
        const controls = MotionPathPlugin.sliceRawPath(route, 0, joinT)[0];
        const join = { x: controls[6], y: controls[7] };

        // Use MotionPathPlugin directly on a proxy for smooth curve sampling & autoRotate
        const motionProxy = { x: curveStartTailWorld.x, y: curveStartTailWorld.y, rotation: startTangent };
        const motionTween = gsap.to(motionProxy, {
          motionPath: {
            path: motionPathEl,
            autoRotate: true,
          },
          ease: "none",
          paused: true,
        });

        const smoothstep = (t: number) => t * t * (3 - 2 * t);
        const easeOutQuad = (t: number) => 1 - (1 - t) * (1 - t);

        // Find where the cable runs vertically: the gun faces front there, and
        // turns over a fixed stretch of scroll on either side.
        const pullTurn = { start: 0.045, end: 0.062, rampIn: 0.015 };
        const turns = [pullTurn];
        const lastTurnEnd = 0.9 - TURN_RAMP - 0.005;
        for (let i = 0; i <= 200; i++) {
          motionTween.progress(i / 200);
          const tangent = Math.cos((motionProxy.rotation * Math.PI) / 180);
          if (Math.abs(tangent) >= TURN_VERTICAL_LIMIT) continue;
          const at = Math.min(0.08 + (i / 200) * 0.82, lastTurnEnd);
          const previous = turns[turns.length - 1];
          // Stay in the front view rather than flicking to the side and back.
          if (at - previous.end < TURN_RAMP * 2 + 0.02) {
            previous.end = Math.max(previous.end, at);
          } else {
            turns.push({ start: at, end: at, rampIn: TURN_RAMP });
          }
        }
        const pullTurnMiddle = 0.0535;
        const finalTurnEnd = turns[turns.length - 1].end;
        // 0 is the side view and 1 is the front view.
        const frontAmount = (p: number) => {
          let amount = 0;
          for (const { start, end, rampIn } of turns) {
            const t =
              p < start ? 1 - (start - p) / rampIn : 1 - Math.max(0, p - end) / TURN_RAMP;
            amount = Math.max(amount, t);
          }
          return smoothstep(Math.min(1, amount));
        };

        const applyAtProgress = (p: number) => {
          const clampedP = Math.min(Math.max(p, 0), 1);
          latestProgress = clampedP;

          // Phases:
          // 0%:         Only docked-gun.png visible in left socket + U-cable
          // 0% - 3%:    Solid docked-gun pulls straight out along socket axis (zero ghosting)
          // 3%:         Switch guns at the shared cable boot without blending images
          // 3% - 9%:    Turn through the front view into the S-curve & begin unfolding
          // 8% - 90%:   S-shaped left-to-right travel across sections
          // 90% - 96%:  Hold at the socket, then turn toward the car
          // 96% - 100%: Hold the connected gun and cable in place
          const pullT = easeOutQuad(Math.min(Math.max(clampedP / 0.03, 0), 1));
          const detached = pullT >= 1;
          const rotT = easeOutQuad(
            Math.min(Math.max((clampedP - 0.04) / 0.04, 0), 1)
          );
          const arcT =
            clampedP > 0.08
              ? Math.min(Math.max((clampedP - 0.08) / 0.82, 0), 1)
              : 0;
          // Hold the tip at the port for 1% of the scroll before turning.
          const pivot = smoothstep(Math.max(0, Math.min(1, (clampedP - 0.91) / 0.05)));

          // Sample actual path tangent BEFORE choosing gun view so direction always matches motion
          let tangentX = -1;
          let tangentY = 0;
          if (clampedP > 0.08 && clampedP < 0.9) {
            motionTween.progress(arcT);
            const tRad = (motionProxy.rotation * Math.PI) / 180;
            tangentX = Math.cos(tRad);
            tangentY = Math.sin(tRad);
          }

          const atCar = clampedP >= 0.9;
          // The side view narrows as it turns, then the matching front view covers it.
          const front = frontAmount(clampedP);
          const sideShare = 1 - front;

          if (dockedGunEl) {
            dockedGunEl.style.opacity = detached ? "0" : "1";
            dockedGunEl.style.transform = `translate3d(${(pullT * pullShiftX).toFixed(1)}px, ${(pullT * pullShiftY).toFixed(1)}px, 0)`;
          }
          if (dockedShadowEl) {
            dockedShadowEl.style.opacity = (1 - pullT).toFixed(3);
          }

          let curRot: number;
          let curScale: number;
          let curDir: number;
          let gunCenterX: number;
          let gunCenterY: number;
          let tailPt: Point;

          if (clampedP <= 0.08) {
            // Only the front view shows at the middle of the turn, so the mirror is unseen.
            curScale = dockedScale;
            curDir = clampedP < pullTurnMiddle ? 1 : -1;
            curRot =
              (clampedP < pullTurnMiddle ? dockedRot : startCurveRot * rotT) * sideShare;

            // Keep the cable boot pinned smoothly on the pull-out anchor -> curve start
            // so turning from right-facing to left-facing produces zero cable jump.
            const pullBootX = dockedCablePt ? dockedCablePt.x + pullShiftX * pullT : seatedCenterX + tailAnchor.x;
            const pullBootY = dockedCablePt ? dockedCablePt.y + pullShiftY * pullT : seatedCenterY + tailAnchor.y;
            const moveT = easeOutQuad(
              Math.min(Math.max((clampedP - 0.03) / 0.05, 0), 1)
            );
            tailPt =
              clampedP <= 0.03
                ? { x: pullBootX, y: pullBootY }
                : {
                    x: pullBootX + (curveStartTailWorld.x - pullBootX) * moveT,
                    y: pullBootY + (curveStartTailWorld.y - pullBootY) * moveT,
                  };

            const curTailOff = getLocalOffsetFromPct(
              cablePct,
              gunW,
              gunH,
              curRot,
              curScale,
              curDir
            );
            gunCenterX = tailPt.x - curTailOff.x;
            gunCenterY = tailPt.y - curTailOff.y;
          } else if (atCar) {
            curRot = handoffRot + (7 - handoffRot) * pivot;
            curScale = carScale * (1 - 0.19 * pivot);
            curDir = -1 + 0.23 * pivot;
            const tip = getLocalOffsetFromPct(carTip, gunH, gunH, curRot, curScale, curDir);
            const boot = getLocalOffsetFromPct(carBoot, gunH, gunH, curRot, curScale, curDir);
            gunCenterX = port.x - tip.x;
            gunCenterY = port.y - tip.y;
            tailPt = { x: gunCenterX + boot.x, y: gunCenterY + boot.y };
          } else {
            tailPt = { x: motionProxy.x, y: motionProxy.y };

            // Interpolate continuously to carScale so handoff at p=0.90 has zero size pop.
            curScale = dockedScale + (carScale - dockedScale) * arcT;
            // Follow horizontal travel along the cable, and face the car after the last turn.
            curDir = tangentX >= 0 && clampedP < finalTurnEnd ? 1 : -1;
            const tangentTilt =
              curDir *
              Math.min(
                44,
                Math.max(
                  -44,
                  (Math.atan2(tangentY, Math.max(0.22, tangentX * curDir)) * 180) / Math.PI
                )
              );

            // Pure deterministic function of arcT (identical forward & reverse, zero lag/jump!)
            const startBlend = 1 - smoothstep(Math.min(1, arcT / 0.14));
            const endBlend = smoothstep(Math.max(0, (arcT - 0.80) / 0.20));
            const midBlend = Math.max(0, 1 - startBlend - endBlend);

            curRot =
              (startCurveRot * startBlend +
                tangentTilt * midBlend +
                handoffRot * endBlend) *
              sideShare;

            const tailOffset = getLocalOffsetFromPct(
              cablePct,
              gunW,
              gunH,
              curRot,
              curScale,
              curDir
            );
            gunCenterX = tailPt.x - tailOffset.x;
            gunCenterY = tailPt.y - tailOffset.y;
          }

          // Both views share the cable boot, and the front view ignores the side view's mirroring.
          if (gunSideImg) {
            gunSideImg.style.transformOrigin = `${cablePct.x}% ${cablePct.y}%`;
            gunSideImg.style.transform = `scaleX(${1 - (1 - FRONT_WIDTH_RATIO) * front})`;
            gunSideImg.style.opacity = `${1 - Math.min(1, Math.max(0, (front - 0.75) / 0.2))}`;
          }
          if (gunFrontImg) {
            gunFrontImg.style.transformOrigin = `${FRONT_CABLE_PCT.x}% ${FRONT_CABLE_PCT.y}%`;
            gunFrontImg.style.transform = `translate(${cablePct.x - FRONT_CABLE_PCT.x}%, ${cablePct.y - FRONT_CABLE_PCT.y}%) scale(${Math.sign(curDir) * FRONT_HEIGHT_RATIO}, ${FRONT_HEIGHT_RATIO})`;
            gunFrontImg.style.opacity = `${Math.min(1, Math.max(0, (front - 0.55) / 0.2))}`;
          }

          const loopT = Math.min(1, arcT / joinT);
          let fullCableD = buildCableLoop(
            origin,
            arcT < joinT ? tailPt : join,
            stationW,
            stationH,
            smoothstep(Math.min(1, loopT / 0.72)),
            smoothstep(Math.max(0, (loopT - 0.72) / 0.28)),
            loopT > 0.72 && loopT < 1
              ? MotionPathPlugin.sliceRawPath(route, 0, arcT)[0]
              : controls
          );
          if (arcT > joinT) {
            const section = MotionPathPlugin.sliceRawPath(route, joinT, arcT);
            if (pivot > 0) {
              // Soft natural gravity sag below the car handle boot before sweeping up-right.
              const points = section[0];
              const end = points.length - 2;
              const bend = socketSize * pivot;
              const room = Math.max(0, stage.clientWidth - tailPt.x - 6);
              const reach = Math.min(bend * 1.15, room * 0.85);
              const x = tailPt.x + reach;
              const y = tailPt.y + bend * 0.22;
              // Project the outlet axis through the same turn as the handle.
              const angle = curRot * Math.PI / 180 + Math.atan2(1, -0.65 * curDir);
              points[end - 2] += (x + reach * 0.32 - points[end - 2]) * pivot;
              points[end - 1] += (y - bend * 0.9 - points[end - 1]) * pivot;
              const tangent = Math.atan2(y - points[end - 1], x - points[end - 2]);
              points[end] = x;
              points[end + 1] = y;
              points.push(
                x + Math.cos(tangent) * bend * 1.2,
                y + Math.sin(tangent) * bend * 1.2,
                tailPt.x + Math.cos(angle) * bend * 0.95,
                tailPt.y + Math.sin(angle) * bend * 0.95,
                tailPt.x, tailPt.y
              );
            }
            const segment = MotionPathPlugin.rawPathToString(section);
            fullCableD += " " + segment.slice(segment.indexOf("C"));
          }
          fullCableD = buildHangingCable(
            fullCableD,
            origin,
            tailPt,
            stationW,
            stationH,
            smoothstep(Math.min(1, Math.max(0, (clampedP - 0.03) / 0.05))),
            smoothstep(Math.min(1, arcT / SLACK_RELEASE))
          );
          // Update green charging pulse overlay + draw the cable on a single canvas
          cablePulseRef.current?.setAttribute("d", fullCableD);
          revealPathRef.current?.setAttribute("d", fullCableD);
          drawCable(fullCableD, stationW);

          gsap.set(gun, {
            x: gunCenterX - gunW / 2,
            y: gunCenterY - gunH / 2,
            rotation: curRot,
            scaleX: curDir * curScale,
            scaleY: curScale,
            opacity: detached ? 1 : 0,
            transformOrigin: "center center",
            force3D: true,
          });

          if (IS_DEV && debugLineRef.current) {
            const tipOff = getLocalOffsetFromPct(
              atCar ? carTip : tipPct,
              atCar ? gunH : gunW,
              gunH,
              curRot,
              curScale,
              curDir
            );
            const tipWorldX = gunCenterX + tipOff.x;
            const tipWorldY = gunCenterY + tipOff.y;
            debugLineRef.current.setAttribute("x1", tipWorldX.toFixed(1));
            debugLineRef.current.setAttribute("y1", tipWorldY.toFixed(1));
            debugLineRef.current.setAttribute("x2", port.x.toFixed(1));
            debugLineRef.current.setAttribute("y2", port.y.toFixed(1));
            if (debugDistLabelRef.current) {
              const distPx = Math.hypot(port.x - tipWorldX, port.y - tipWorldY);
              debugDistLabelRef.current.textContent = `${distPx.toFixed(1)} px`;
            }
          }

          // Activate green energy dots flowing from charger to gun + port glow + "Charging..." pill
          // ONLY after the gun finishes connecting to the car port.
          stage.toggleAttribute("data-charging", clampedP >= 0.96);
          if (cableSvgRef.current) {
            cableSvgRef.current.style.filter = "";
          }
        };

        applyProgressRef.current = applyAtProgress;
        applyAtProgress(latestProgress);

        if (prefersReducedMotion || previewProgress !== null) return;

        scrollTrigger = ScrollTrigger.create({
          trigger: stage,
          start: "top top",
          end: () =>
            `+=${Math.max(480, port.y - window.innerHeight * 0.45)}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            followScroll(self.progress);
          },
        });
      };

      const rebuild = () => {
        setupAnimation();
        ScrollTrigger.refresh();
        if (scrollTrigger) followScroll(scrollTrigger.progress);
      };

      const initRaf = requestAnimationFrame(rebuild);

      let resizeTimer: ReturnType<typeof setTimeout> | null = null;
      const handleResize = () => {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(rebuild, 120);
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(stage);
      const portEl = stage.querySelector<HTMLElement>(
        '[data-charging-anchor="car-port"]'
      );
      if (portEl?.parentElement) {
        resizeObserver.observe(portEl.parentElement);
      }

      window.addEventListener("resize", handleResize);
      window.addEventListener("orientationchange", handleResize);
      window.addEventListener("charging-layout-ready", handleResize);
      window.visualViewport?.addEventListener("resize", handleResize);

      return () => {
        cancelAnimationFrame(initRaf);
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeObserver.disconnect();
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("orientationchange", handleResize);
        window.removeEventListener("charging-layout-ready", handleResize);
        window.visualViewport?.removeEventListener("resize", handleResize);
        scrollTrigger?.kill();
        followScroll.tween.kill();
      };
    },
    {
      scope: stageRef,
      dependencies: [
        tipPct,
        cablePct,
        portPct,
        finalRot,
        finalScaleFactor,
      ],
    }
  );

  return (
    <div ref={stageRef} className="relative overflow-x-clip">
      {children}

      {/* Cable canvas: one layer, shaded to match the photographed right-side cable */}
      <canvas
        ref={cableCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[15] h-full w-full"
        style={{ filter: "drop-shadow(0 3px 5px rgba(0, 0, 0, 0.14))" }}
      />

      {/* Shared SVG Layer: Invisible Math Guide + Charging Energy Pulses Only */}
      <svg
        ref={cableSvgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[16] h-full w-full overflow-visible"
      >
        <path ref={motionSvgPathRef} fill="none" stroke="none" />
        <mask id={revealMaskId}>
          <path
            ref={revealPathRef}
            className="charge-reveal"
            fill="none"
            stroke="var(--color-surface)"
            strokeWidth="32"
            pathLength="1"
            strokeDasharray="1 1"
          />
        </mask>
        <path
          ref={cablePulseRef}
          className="charge-flow"
          mask={`url(#${revealMaskId})`}
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="14 46"
          style={{
            filter: "drop-shadow(0 0 6px color-mix(in srgb, var(--color-brand) 85%, transparent))",
          }}
        />
        {IS_DEV && showAnchorEditor ? (
          <line
            ref={debugLineRef}
            stroke="var(--color-brand)"
            strokeWidth="2"
            strokeDasharray="5 4"
            opacity="0.9"
          />
        ) : null}
      </svg>

      {/* Independent Scroll-Driven Photorealistic Charging Gun */}
      <div
        ref={gunRef}
        style={{ opacity: 0 }}
        className="pointer-events-none absolute left-0 top-0 z-[19] aspect-square w-[74px] overflow-visible will-change-transform sm:w-[88px]"
      >
        <Image
          ref={gunSideImgRef}
          src={chargingScrollStage.gunSrc}
          alt={chargingScrollStage.gunAlt}
          width={1024}
          height={1024}
          priority
          onLoad={() =>
            window.dispatchEvent(new Event("charging-layout-ready"))
          }
          className="h-full w-full object-contain brightness-[1.08] contrast-[0.94] saturate-[0.15] drop-shadow-[0_6px_10px_rgba(0,0,0,0.4)]"
        />

        <Image
          ref={gunFrontImgRef}
          src={chargingScrollStage.gunFrontSrc}
          alt=""
          aria-hidden="true"
          width={1024}
          height={1024}
          priority
          style={{ opacity: 0 }}
          className="absolute inset-0 h-full w-full object-contain brightness-[1.08] contrast-[0.94] saturate-[0.15] drop-shadow-[0_6px_10px_rgba(0,0,0,0.4)]"
        />

        {/* Gun Tip Anchor */}
        <span
          id="gun-tip-anchor"
          ref={gunTipRef}
          style={{ left: `${tipPct.x}%`, top: `${tipPct.y}%` }}
          className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2"
        />

        {/* Gun Cable Anchor */}
        <span
          id="gun-cable-anchor"
          ref={gunCableRef}
          style={{ left: `${cablePct.x}%`, top: `${cablePct.y}%` }}
          className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2"
        />
      </div>
    </div>
  );
}
