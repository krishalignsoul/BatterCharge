"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CalendarDays, Check, Clock3, MapPin, PlugZap, Zap } from "lucide-react";
import { PhoneFrame } from "@/components/LandingPanel/common/AppPreview";
import styles from "@/styles/LandingPanel/Section/Features/EcosystemSection.module.css";

// One illustrative session, shared by the previews. No live station or payment data.
const stations = [
  { name: "Mantri Mall", distance: "0.8 km", x: 48, y: 44 },
  { name: "Orion Mall", distance: "3.4 km", x: 19, y: 32 },
  { name: "World Trade Center", distance: "3.6 km", x: 78, y: 53 },
];
const slots = ["10:00", "10:30", "11:00", "11:30"];
const nodes = [[6, 38], [17, 105], [28, 18], [36, 82], [64, 38], [74, 108], [84, 26], [95, 78]];

function Network() {
  return (
    <div className={styles.constellation} aria-hidden>
      <svg viewBox="0 0 600 130" preserveAspectRatio="none" fill="none">
        {nodes.map(([x, y], i) => {
          const path = `M${x * 6} ${y} Q${(x + 50) * 3} ${i % 2 ? 130 : 0} 300 65`;
          return (
            <g key={x}>
              <path d={path} stroke="var(--color-line)" strokeOpacity=".24" />
              <path className={styles.signal} d={path} pathLength="100" stroke="var(--color-brand)"
                strokeWidth="2" style={{ animationDelay: `-${i * 0.53}s` }} />
            </g>
          );
        })}
      </svg>
      {nodes.map(([x, y]) => (
        <span key={x} style={{ left: `${x}%`, top: `${y / 130 * 100}%` }} />
      ))}
      <div className={styles.hub}><Zap size={26} fill="currentColor" /></div>
    </div>
  );
}

function StationMap({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  const station = stations[selected];
  return (
    <div className={styles.map}>
      <svg aria-hidden viewBox="0 0 360 200" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <path fill="var(--color-mint)" d="M0 15 90 0 101 55 47 92 0 74ZM255 100 360 51V180L294 164Z" />
        <g fill="none" stroke="var(--color-surface)" strokeWidth="3">
          <path d="M0 45 360 137M0 90 360 180M52 0 8 200M103 0 60 200M136 0 94 200M182 0 139 200M237 0 201 200M276 0 248 200M320 0 292 200M0 122 360 200M0 2 360 91M109 0 360 52" />
          <path strokeWidth="8" d="M-8 175 162 83Q180 71 221 75L370 19M88 -4 121 89 226 210M262 -10 243 62 330 205" />
          <path stroke="var(--color-body)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            d={`M122 131 L114 110 L${station.x * 3.6} ${station.y * 2}`} />
        </g>
        <circle cx="122" cy="131" r="6" fill="var(--color-foreground)" stroke="var(--color-surface)" strokeWidth="2" />
      </svg>
      {stations.map(({ name, x, y }, i) => (
        <button type="button" key={name} style={{ left: `${x}%`, top: `${y}%` }} className={styles.marker}
          aria-label={`Preview ${name}`} aria-pressed={selected === i} onClick={() => onSelect(i)}>
          <span><Zap size={15} fill="currentColor" /></span>
        </button>
      ))}
      <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-2xl bg-surface px-3 py-2.5 text-sm shadow-panel" aria-live="polite">
        <MapPin size={16} className="shrink-0 text-brand-ink" />
        <strong className="truncate">{station.name}</strong>
        <span className="ml-auto shrink-0 text-xs text-body">{station.distance}</span>
      </div>
    </div>
  );
}

export function EcosystemSection() {
  const root = useRef<HTMLElement>(null);
  const meter = useRef<SVGCircleElement>(null);
  const percent = useRef<HTMLSpanElement>(null);
  const [station, setStation] = useState(0);
  const [slot, setSlot] = useState(0);
  const location = stations[station].name;
  const finish = slots[slot + 1] ?? "12:00";

  useEffect(() => {
    const section = root.current!;
    const ring = meter.current!;
    const label = percent.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const battery = { value: 20 };
    const charge = gsap.to(battery, {
      paused: true, value: 80, duration: 3.2, delay: 0.25, ease: "power2.out",
      onUpdate() {
        label.textContent = String(Math.round(battery.value));
        ring.style.strokeDashoffset = String(100 - battery.value);
      },
    });

    function syncCharge() {
      if (motion.matches) charge.progress(1).pause();
      else if (ring.closest('[data-visible="true"]')) charge.play();
      else charge.pause();
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const card = entry.target as HTMLElement;
        const visible = entry.intersectionRatio >= 0.15;
        card.dataset.visible = String(visible);
        if (visible) card.dataset.entered = "true";
      }
      syncCharge();
    }, { threshold: 0.15 });
    section.querySelectorAll("[data-reveal]").forEach((card) => observer.observe(card));
    motion.addEventListener("change", syncCharge);
    syncCharge();
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncCharge);
      charge.kill();
    };
  }, []);

  return (
    <section ref={root} aria-labelledby="ecosystem-title" className={`${styles.section} border-t border-line py-16 lg:py-24`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div data-reveal className="mx-auto mb-10 max-w-3xl text-center lg:mb-14">
          <p className="text-[11px] font-bold tracking-[0.18em] text-brand-ink">THE BATTERCHARGE ECOSYSTEM</p>
          <h2 id="ecosystem-title" className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.5rem]">
            One App. <span className="text-brand-heading">Every Charge.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-body sm:text-lg">
            From finding your next charging station to completing your payment, everything you need for a seamless electric journey is right at your fingertips.
          </p>
        </div>

        <div className={styles.bento}>
          <article data-reveal className={styles.discovery}>
            <h3>Smart Station Discovery</h3>
            <StationMap selected={station} onSelect={setStation} />
          </article>

          <div data-reveal className={styles.showcase} aria-hidden>
            <div className={styles.device}>
              <PhoneFrame tab="Home">
                <div className="mt-5 flex items-center gap-1.5 text-sm font-bold">
                  <Zap className="rounded-md bg-foreground p-1 text-brand" size={23} /> BatterCharge
                </div>
                <div className={styles.car}>
                  <Image src="/LandingPanel/images/tesla-charging-3d.png" alt="" width={200} height={73} className="relative h-auto w-full drop-shadow-md" />
                </div>
                <div className="rounded-2xl border border-line bg-surface p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-brand-ink">Next charge</p>
                  <p key={location} className="mt-1 text-base font-bold">{location}</p>
                  <p className="mt-0.5 text-[11px] text-body">CCS2 · 60 kW DC · {stations[station].distance}</p>
                  <div className="mt-3 flex items-center gap-1.5 border-t border-line pt-3 text-xs font-semibold">
                    <Clock3 size={14} /> Today, {slots[slot]} – {finish}
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xl bg-mint px-3 py-2.5 text-xs">
                  <span>Charge target</span><strong>80%</strong>
                </div>
              </PhoneFrame>
            </div>
          </div>

          <article data-reveal className={styles.booking}>
            <h3>Instant Slot Booking</h3>
            <p className="mt-4 flex items-center gap-2 text-sm text-body">
              <CalendarDays size={16} /> Today · 30 min
            </p>
            <div className={styles.slots} role="group" aria-label="Choose a sample start time">
              {slots.map((time, i) => (
                <button type="button" key={time} aria-pressed={slot === i} onClick={() => setSlot(i)}>{time}</button>
              ))}
            </div>
          </article>

          <article data-reveal className={styles.live}>
            <h3>Live Charging Status</h3>
            <div className="mt-5 flex items-center justify-around gap-2">
              <div className={styles.gauge}>
                <svg aria-hidden viewBox="0 0 120 120" fill="none" strokeWidth="8">
                  <circle cx="60" cy="60" r="54" stroke="currentColor" opacity=".12" />
                  <circle ref={meter} cx="60" cy="60" r="54" pathLength="100" strokeDasharray="100" strokeDashoffset="80"
                    strokeLinecap="round" stroke="var(--color-brand)" />
                </svg>
                <strong className="text-3xl tracking-tight tabular-nums"><span ref={percent}>20</span>%</strong>
              </div>
              <div>
                <p className="text-xs text-line">Est. finish</p>
                <p className="text-2xl font-semibold tabular-nums">{finish} <span className="text-xs">{finish === "12:00" ? "PM" : "AM"}</span></p>
                <p className="mt-2 flex items-center gap-1 text-xs text-mint"><PlugZap size={15} /> 60 kW DC</p>
              </div>
            </div>
          </article>

          <article data-reveal className={styles.payment}>
            <h3>Seamless Payments</h3>
            <div className={styles.receipt}>
              <span className={styles.check}><Check size={23} strokeWidth={3} /></span>
              <strong className="mt-2 text-3xl tracking-tight">₹432</strong>
              <span className="text-sm font-medium text-brand-ink">Payment successful</span>
              <div className="mt-4 flex w-full justify-between border-t border-dashed border-line pt-3 text-xs text-body">
                <span>24 kWh × ₹18</span><strong>UPI</strong>
              </div>
            </div>
          </article>

          <article data-reveal className={styles.network}>
            <h3>Connected Charging Network</h3>
            <Network />
          </article>
        </div>
        <p className="mt-5 text-center text-xs text-muted">Interactive demo · Stations, times and payments are illustrative.</p>
      </div>
    </section>
  );
}
