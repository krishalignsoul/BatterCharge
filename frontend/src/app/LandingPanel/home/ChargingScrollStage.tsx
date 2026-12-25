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
    sagPx: 64,
  },
  mobile: {
    leftSwingVw: 0.14,
    rightSwingVw: 0.86,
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
  wp2PartnerFirstRow: Point,
  teslaSectionTop: number,
  wp4CarPort: Point
): string {
  const isMobile = stageWidth < S_ROUTE_CONFIG.mobileBreakpointPx;
  const cfg = isMobile ? S_ROUTE_CONFIG.mobile : S_ROUTE_CONFIG.desktop;

  // 4 DOM-derived waypoints: Right (station) -> Left (first partner row) -> Right (Tesla section start) -> Down (Car port)
  const wp1 = wp1Station;
  const wp2: Point = {
    x: stageWidth * cfg.leftSwingVw,
    y: wp2PartnerFirstRow.y,
  };
  const wp3: Point = {
    x: stageWidth * cfg.rightSwingVw,
    y: teslaSectionTop,
  };
  const wp4 = wp4CarPort;

  const dy12 = Math.max(80, wp2.y - wp1.y);
  const dy23 = Math.max(80, wp3.y - wp2.y);
  const dy34 = Math.max(80, wp4.y - wp3.y);

  // Segment 1 (wp1 -> wp2): natural gravity sag dropping smoothly out before sweeping left
  const c1: Point = {
    x: wp1.x - stageWidth * (isMobile ? 0.08 : 0.12),
    y: wp1.y + dy12 * 0.62 + cfg.sagPx,
  };
  const c6: Point = {
    x: wp4.x + stageWidth * (isMobile ? 0.07 : 0.11),
    y: wp4.y - dy34 * 0.08,
  };

  // Round each end independently so a wider logo grid cannot pinch the turns.
  const radius = Math.min(dy23 / 2, (wp3.x - wp2.x) * 0.28);
  const handle = (4 / 3) * Math.tan(Math.PI / 8) * radius;
  const entry = Math.sqrt((2 / 3) * radius * Math.abs(c1.x - wp2.x));
  const exit = Math.sqrt((2 / 3) * radius * Math.abs(wp3.x - c6.x));
  const c2 = { x: wp2.x, y: wp2.y - Math.min(entry, dy12 * 0.55) };
  const c5 = { x: wp3.x, y: wp3.y + Math.min(exit, dy34 * 0.65) };
  const left = { x: wp2.x + radius, y: wp2.y + radius };
  const right = { x: wp3.x - radius, y: wp3.y - radius };
  const bridge = (right.x - left.x) / 3;
  const point = ({ x, y }: Point) => `${x.toFixed(2)} ${y.toFixed(2)}`;

  return [
    `M ${point(wp1)}`,
    `C ${point(c1)} ${point(c2)} ${point(wp2)}`,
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

export function ChargingScrollStage({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cableSvgRef = useRef<SVGSVGElement>(null);
  const gunRef = useRef<HTMLDivElement>(null);
  const gunSideImgRef = useRef<HTMLImageElement>(null);
  const gunFrontImgRef = useRef<HTMLImageElement>(null);
  const gunTipRef = useRef<HTMLSpanElement>(null);
  const gunCableRef = useRef<HTMLSpanElement>(null);
  const motionSvgPathRef = useRef<SVGPathElement>(null);
  const cableShadowRef = useRef<SVGPathElement>(null);
  const cableBaseRef = useRef<SVGPathElement>(null);
  const cableMidRef = useRef<SVGPathElement>(null);
  const cableHighlightRef = useRef<SVGPathElement>(null);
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

      let scrollTl: gsap.core.Timeline | null = null;

      const setupAnimation = () => {
        scrollTl?.scrollTrigger?.kill();
        scrollTl?.kill();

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

        const teslaSection = stage.querySelector<HTMLElement>(
          '[data-charging-anchor="tesla-section"]'
        );
        if (!teslaSection) return;
        const teslaSectionTop =
          teslaSection.getBoundingClientRect().top - stage.getBoundingClientRect().top;

        const provisionalD = buildSRouteFromWaypoints(
          stage.clientWidth,
          provisionalStartTail,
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

        const applyAtProgress = (p: number) => {
          const clampedP = Math.min(Math.max(p, 0), 1);

          // Phases:
          // 0%:         Only docked-gun.png visible in left socket + U-cable
          // 0% - 3%:    Solid docked-gun pulls straight out along socket axis (zero ghosting)
          // 3%:         Switch guns at the shared cable boot without blending images
          // 4% - 8%:    Smoothly rotate into S-curve & begin unfolding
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

          const atCar = clampedP >= 0.9;
          const isPullTurn = clampedP >= 0.045 && clampedP < 0.062;
          const isLeftSwingTurn = !atCar && clampedP > 0.08 && arcT >= 0.24 && arcT < 0.30;
          const isRightSwingTurn = !atCar && clampedP > 0.08 && arcT >= 0.66 && arcT < 0.72;
          const isFrontTurn = isPullTurn || isLeftSwingTurn || isRightSwingTurn;
          if (gunSideImg) gunSideImg.style.opacity = isFrontTurn ? "0" : "1";
          if (gunFrontImg) gunFrontImg.style.opacity = isFrontTurn ? "1" : "0";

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
            curScale = isPullTurn ? dockedScale * FRONT_HEIGHT_RATIO : dockedScale;
            curDir = isPullTurn ? 1 : clampedP < 0.045 ? 1 : -1;
            curRot =
              clampedP < 0.045
                ? dockedRot
                : isPullTurn
                  ? dockedRot * (1 - rotT) + startCurveRot * rotT * 0.35
                  : startCurveRot * rotT;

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

            const activeCablePct = isPullTurn ? FRONT_CABLE_PCT : cablePct;
            const curTailOff = getLocalOffsetFromPct(
              activeCablePct,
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
            motionTween.progress(arcT);
            tailPt = { x: motionProxy.x, y: motionProxy.y };

            // Interpolate continuously to carScale so handoff at p=0.90 has zero size pop.
            curScale = dockedScale + (carScale - dockedScale) * arcT;
            if (isFrontTurn) {
              curScale *= FRONT_HEIGHT_RATIO;
              curDir = 1;
            } else {
              // Face left when moving left (station -> wp2, wp3 -> car),
              // and face right when sweeping right (wp2 -> wp3).
              curDir = arcT >= 0.30 && arcT < 0.66 ? 1 : -1;
            }

            const bankDir = isFrontTurn ? 0 : curDir;
            const normalizedBank = Math.max(
              -26,
              Math.min(26, Math.sin((motionProxy.rotation * Math.PI) / 180) * 24 * bankDir)
            );

            // Pure deterministic function of arcT (identical forward & reverse, zero lag/jump!)
            const startBlend = 1 - smoothstep(Math.min(1, arcT / 0.16));
            const endBlend = smoothstep(Math.max(0, (arcT - 0.78) / 0.22));
            const midBlend = Math.max(0, 1 - startBlend - endBlend);

            curRot =
              startCurveRot * startBlend +
              normalizedBank * midBlend +
              handoffRot * endBlend;

            const activeCablePct = isFrontTurn ? FRONT_CABLE_PCT : cablePct;
            const tailOffset = getLocalOffsetFromPct(
              activeCablePct,
              gunW,
              gunH,
              curRot,
              curScale,
              curDir
            );
            gunCenterX = tailPt.x - tailOffset.x;
            gunCenterY = tailPt.y - tailOffset.y;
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
          cableShadowRef.current?.setAttribute("d", fullCableD);
          cableBaseRef.current?.setAttribute("d", fullCableD);
          cableMidRef.current?.setAttribute("d", fullCableD);
          cableHighlightRef.current?.setAttribute("d", fullCableD);
          cablePulseRef.current?.setAttribute("d", fullCableD);
          revealPathRef.current?.setAttribute("d", fullCableD);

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

          if (cableSvgRef.current) {
            cableSvgRef.current.style.filter = pivot > 0 ? `grayscale(${pivot})` : "";
          }
        };

        applyProgressRef.current = applyAtProgress;
        applyAtProgress(prefersReducedMotion ? 1 : (previewProgress ?? 0));

        if (prefersReducedMotion || previewProgress !== null) return;

        const tracker = { p: 0 };
        scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () =>
              `+=${Math.max(480, port.y - window.innerHeight * 0.45)}`,
            scrub: S_ROUTE_CONFIG.scrub,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              applyAtProgress(self.progress);
            },
          },
        });

        scrollTl.to(tracker, {
          p: 1,
          duration: 1,
          ease: "none",
        });
      };

      const initRaf = requestAnimationFrame(() => {
        setupAnimation();
        ScrollTrigger.refresh();
      });

      let resizeTimer: ReturnType<typeof setTimeout> | null = null;
      const handleResize = () => {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          setupAnimation();
          ScrollTrigger.refresh();
        }, 120);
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
        scrollTl?.scrollTrigger?.kill();
        scrollTl?.kill();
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

      {/* Shared SVG Layer: Cylindrical Rubber Cable + Energy Pulses */}
      <svg
        ref={cableSvgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[15] h-full w-full overflow-visible"
      >
        <path ref={motionSvgPathRef} fill="none" stroke="none" />
        <path
          ref={cableShadowRef}
          fill="none"
          stroke="rgba(0, 0, 0, 0.24)"
          strokeWidth="14.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: "blur(3.5px)" }}
        />
        <path
          ref={cableBaseRef}
          fill="none"
          stroke="#0c0c0c"
          strokeWidth="10.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          ref={cableMidRef}
          fill="none"
          stroke="#262626"
          strokeWidth="6.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
          style={{ filter: "blur(0.8px)" }}
        />
        <path
          ref={cableHighlightRef}
          fill="none"
          stroke="#7d7d7d"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.62"
          style={{ filter: "blur(0.5px)" }}
        />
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
