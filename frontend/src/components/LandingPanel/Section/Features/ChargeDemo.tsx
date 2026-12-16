import { type CSSProperties, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, MapPin, Pause, Play, Zap } from "lucide-react";
import { CHARGE_ESTIMATE_DATA as data } from "@/constants";
import styles from "./ChargeDemo.module.css";

const steps = [
  ["Your vehicle", "Set charge target"],
  ["Charge target", "See estimate"],
  ["Charge estimate", "Simulate charging"],
  ["Charging demo", "View summary"],
  ["Session summary", "Start again"],
] as const;

type Props = { target: number; onTargetChange: (value: number) => void; energy: number; cost: number };

export function ChargeDemo({ target, onTargetChange, energy, cost }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPaused(motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= 0.4);
    }, { threshold: 0.4 });
    observer.observe(container.current!);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  const [title, action] = steps[step];
  const next = (step + 1) % steps.length;
  const receipt = step === steps.length - 1;

  function select(index: number) {
    setPaused(true);
    setStep(index);
  }

  return (
    <div ref={container} className={styles.demo} data-running={visible && !paused}
      style={{ "--start-offset": 100 - data.startPercent } as CSSProperties}
      role="group" aria-label="Charging walkthrough">
      <div className={styles.phone}>
        <div aria-hidden className="flex items-center justify-between px-2 text-[11px] font-semibold">
          9:41 <span className="h-4 w-16 rounded-full bg-foreground" /> 5G
        </div>
        <div className="mt-4 grid grid-cols-[36px_1fr_36px] items-center">
          <button type="button" aria-label="Previous step" disabled={!step} onClick={() => select(step - 1)}
            className="grid size-9 cursor-pointer place-items-center rounded-full bg-surface disabled:invisible">
            <ArrowLeft size={17} />
          </button>
          <h3 className="text-center text-base font-bold" aria-live={paused ? "polite" : "off"}>{title}</h3>
          <span className="text-center text-xs font-semibold text-muted">{step + 1}/{steps.length}</span>
        </div>
        <div key={step} className={styles.screen}>
          {step < 2 ? (
            <>
              <div className="relative mt-4 grid h-32 place-items-center">
                <div className="absolute size-32 rounded-full bg-mint" />
                <Image src="/images/tesla-charging-3d.png" alt="White electric car" width={217} height={80}
                  className="relative h-auto w-full max-w-[217px] drop-shadow-md" />
              </div>
              <div className="my-4 text-center">
                <strong className="text-3xl">{step === 0 ? data.startPercent : target}%</strong>
                <p className="text-xs text-muted">{step === 0 ? "Current battery" : "Target charge"}</p>
              </div>
              {step === 0 ? (
                <div className={styles.sheet}>
                  <p className="flex items-center gap-2 font-semibold"><MapPin size={16} />Mantri Mall</p>
                  <p className="mt-1 text-muted">CCS2 · 60 kW DC · ₹{data.pricePerKwh}/kWh</p>
                  <p className="mt-3 border-t border-line pt-3">Battery capacity <strong className="float-right">{data.capacityKwh} kWh</strong></p>
                </div>
              ) : (
                <div className={styles.sheet}>
                  <input type="range" aria-label="Demo target charge" aria-valuetext={`${target} percent`}
                    min={data.startPercent} max={100} value={target}
                    onChange={(event) => { setPaused(true); onTargetChange(event.currentTarget.valueAsNumber); }}
                    className="h-7 w-full cursor-pointer accent-brand-ink" />
                  <div className="flex justify-between">
                    {[50, 80, 100].map(value => (
                      <button key={value} type="button" aria-pressed={value === target}
                        className="cursor-pointer rounded-full bg-background px-3 py-2 font-semibold aria-pressed:bg-mint"
                        onClick={() => { setPaused(true); onTargetChange(value); }}>{value}%</button>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {step === 3 ? (
                <div className="relative mx-auto my-5 grid size-36 place-items-center">
                  <svg aria-hidden className="absolute inset-0 -rotate-90" viewBox="0 0 120 120" fill="none" strokeWidth="8">
                    <circle cx="60" cy="60" r="54" stroke="var(--color-line)" />
                    <circle cx="60" cy="60" r="54" pathLength="100" stroke="var(--color-brand)" strokeLinecap="round"
                      strokeDasharray="100" strokeDashoffset={100 - target} className={styles.charging} />
                  </svg>
                  <div className="text-center">
                    <Zap className="mx-auto fill-brand text-brand" size={20} />
                    <strong className="text-3xl">{target}%</strong>
                    <p className="text-xs text-muted">Target</p>
                  </div>
                </div>
              ) : (
                <div className="my-5 grid h-36 justify-items-center content-center gap-1 rounded-3xl bg-mint">
                  {receipt ? <Check size={24} /> : <Zap size={24} />}
                  <strong className="text-4xl">₹{cost}</strong>
                  <span className="text-xs">{receipt ? "Simulated total" : "Estimated cost"}</span>
                </div>
              )}
              <dl className={styles.sheet}>
                {[
                  ["Battery", `${data.startPercent}% → ${target}%`],
                  [data.energyLabel, `${energy} kWh`],
                  ["Rate", `₹${data.pricePerKwh}/kWh`],
                  [data.costLabel, `₹${cost}`],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between py-1.5 last:border-t last:border-line">
                    <dt className="text-body">{label}</dt><dd className="font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>
        <button type="button" onClick={() => select(next)}
          className="mt-auto flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-foreground py-3 text-sm font-semibold text-background hover:bg-body">
          {action} <ArrowRight size={16} />
        </button>
        <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-foreground" />
      </div>
      <div className="mt-5 flex items-center gap-2">
        {steps.map(([label], index) => (
          <button key={label} type="button" aria-label={`Show step ${index + 1}: ${label}`}
            aria-current={index === step ? "step" : undefined}
            onClick={() => select(index)}
            className="flex h-11 flex-1 cursor-pointer items-center">
            <span className="block h-1 w-full overflow-hidden rounded-full bg-line">
              {index === step && (
                <span className={styles.progress} onAnimationEnd={() => setStep(next)} />
              )}
              {index < step && <span className="block h-full bg-foreground" />}
            </span>
          </button>
        ))}
        <button type="button" aria-label={paused ? "Play walkthrough" : "Pause walkthrough"}
          onClick={() => setPaused(!paused)}
          className="grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-surface hover:bg-mint">
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
    </div>
  );
}
