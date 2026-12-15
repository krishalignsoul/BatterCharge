import Image from "next/image";
import styles from "./HowItWorks.module.css";
import { HOW_IT_WORKS_META, STEPS_DATA } from "@/constants";

function StepVisual({ stepIndex }: { stepIndex: number }) {
  if (stepIndex === 0) {
    return (
      <div className="relative h-[460px] w-[260px] sm:h-[500px] sm:w-[280px]">
        <Image
          src="/images/how-it-works-phone-1.png"
          alt="BatterCharge mobile app showing nearby EV chargers"
          fill
          sizes="(max-width: 640px) 260px, 280px"
          priority
          className="object-contain drop-shadow-[0_24px_45px_rgba(16,31,43,0.18)]"
        />
      </div>
    );
  }

  if (stepIndex === 1) {
    return (
      <div className="relative flex h-[470px] w-[245px] flex-col justify-between rounded-[42px] border-[5px] border-foreground bg-background p-3.5 text-foreground shadow-[-10px_24px_50px_rgba(16,31,43,0.22)] ring-2 ring-line [transform:perspective(1100px)_rotateY(-12deg)_rotateX(2deg)]">
        <div>
          <div className="flex items-center justify-between px-2 pt-0.5 text-[10px] font-semibold text-foreground">
            <span>9:41</span>
            <span className="h-4 w-16 rounded-full bg-foreground" />
            <span className="text-[9px]">5G</span>
          </div>

          <div className="mt-4 rounded-2xl border border-brand/60 bg-surface p-3">
            <div className="flex items-center justify-between">
              <span className="rounded bg-line px-1.5 py-0.5 text-[8px] font-bold uppercase text-foreground">
                STATION
              </span>
              <span className="text-[10px] font-bold text-brand-ink">
                60 kW DC
              </span>
            </div>
            <p className="mt-1.5 text-xs font-bold text-foreground">
              Mantri Mall Charging Station
            </p>
            <p className="text-[10px] text-body/75">
              Gun 2 · CCS2 · Available
            </p>
          </div>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-body/70">
            Select Duration
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[11px] font-semibold">
            <span className="rounded-xl border border-foreground/15 bg-surface py-2 text-body">
              30m
            </span>
            <span className="rounded-xl bg-foreground py-2 text-background">
              1 hr
            </span>
            <span className="rounded-xl border border-foreground/15 bg-surface py-2 text-body">
              2 hr
            </span>
          </div>

          <div className="mt-3.5 flex items-center justify-between rounded-xl border border-foreground/10 bg-line/45 px-3 py-2.5 text-xs">
            <span className="text-body">Wallet · ₹350</span>
            <span className="font-bold text-foreground">₹312</span>
          </div>

          <div className="mt-3 rounded-xl bg-brand py-2.5 text-center text-xs font-bold text-foreground">
            Confirm Booking
          </div>
        </div>

        <div className="flex items-center justify-between rounded-full bg-foreground px-3 py-2 text-[10px] text-line/70">
          <span className="rounded-full bg-brand px-3 py-1 font-bold text-foreground">
            Book
          </span>
          <span>Map</span>
          <span>Stats</span>
          <span>User</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-[470px] w-[245px] flex-col justify-between rounded-[42px] border-[5px] border-foreground bg-background p-3.5 text-foreground shadow-[-10px_24px_50px_rgba(16,31,43,0.22)] ring-2 ring-line [transform:perspective(1100px)_rotateY(-12deg)_rotateX(2deg)]">
      <div>
        <div className="flex items-center justify-between px-2 pt-0.5 text-[10px] font-semibold text-foreground">
          <span>9:41</span>
          <span className="h-4 w-16 rounded-full bg-foreground" />
          <span className="text-[9px]">5G</span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-line px-2.5 py-1 text-[10px] font-semibold text-foreground">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
            Charging Live
          </span>
          <span className="text-xs font-bold text-brand-ink">58 kW</span>
        </div>

        <div className="mt-3 rounded-2xl border border-brand/60 bg-surface p-3.5">
          <p className="text-xs font-bold text-foreground">
            Mantri Mall Charging Station
          </p>
          <p className="mt-0.5 text-[10px] text-body/75">
            Gun 2 · ₹18 / kWh
          </p>

          <div className="mt-4">
            <div className="flex justify-between text-[11px] font-semibold text-foreground">
              <span>Battery Level</span>
              <span className="text-brand-ink">78%</span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-line">
              <div className="h-full w-4/5 rounded-full bg-brand" />
            </div>
            <p className="mt-1.5 text-[10px] text-body/70">
              14 mins remaining to 80%
            </p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-xl border border-foreground/10 bg-surface p-2.5">
            <p className="text-[9px] uppercase text-body/70">Delivered</p>
            <p className="mt-0.5 text-sm font-bold text-foreground">12.1 kWh</p>
          </div>
          <div className="rounded-xl border border-foreground/10 bg-surface p-2.5">
            <p className="text-[9px] uppercase text-body/70">Amount</p>
            <p className="mt-0.5 text-sm font-bold text-foreground">₹ 218</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-full bg-foreground px-3 py-2 text-[10px] text-line/70">
        <span>Home</span>
        <span>Map</span>
        <span className="rounded-full bg-brand px-3 py-1 font-bold text-foreground">
          Live
        </span>
        <span>User</span>
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-x-clip border-t border-foreground/10 bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-14 text-center">
          <h2 className="text-4xl font-bold tracking-[-0.025em] text-foreground sm:text-5xl">
            How It{" "}
            <span className="font-bold text-brand-heading">
              Works
            </span>
          </h2>
        </div>

        {/* Clay-Style Sticky Stacked Deck of Cards */}
        <div className="relative flex flex-col gap-10 pb-20">
          {STEPS_DATA.steps.map((item, idx) => {
            const meta = HOW_IT_WORKS_META[idx] ?? HOW_IT_WORKS_META[0];
            return (
              <div
                key={item.step}
                className={`sticky ${styles.card} ${meta.stickyTop} ${meta.zIndex} grid min-h-[540px] grid-cols-1 items-stretch overflow-hidden rounded-panel border border-line ${meta.cardBg} shadow-[0_-12px_40px_rgba(16,31,43,0.08)] lg:grid-cols-12`}
              >
                {/* Left Content Column */}
                <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-12">
                  <div>
                    {/* Step label and progress */}
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] font-bold tracking-wider text-foreground">
                        {meta.badge}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {STEPS_DATA.steps.map((s, sIdx) => (
                          <span
                            key={s.step}
                            className={`h-1.5 rounded-full transition-all ${
                              sIdx === idx
                                ? "w-5 bg-brand"
                                : "w-1.5 bg-foreground/20"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="mt-4 text-2xl lg:mt-6 font-bold tracking-tight text-foreground sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-md lg:mt-4 text-sm leading-relaxed text-body/85 sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-foreground/10 pt-3 lg:mt-10 lg:pt-5">
                    <p className="text-xs font-semibold text-body">
                      {meta.highlight}
                    </p>
                  </div>
                </div>

                {/* Right Media Showcase Column */}
                <div className="relative flex items-center justify-center overflow-hidden border-t border-foreground/10 bg-line/45 p-4 lg:min-h-[540px] lg:p-6 lg:col-span-6 lg:border-l lg:border-t-0">
                  {/* Subtle Grid Box Background */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(16,31,43,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,31,43,0.06)_1px,transparent_1px)] bg-[size:48px_52px] [mask-image:radial-gradient(ellipse_80%_65%_at_50%_0%,#000_75%,transparent_110%)]"
                  />
                  {/* Subtle Ambient Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-3xl"
                  />
                  <div className={`${styles.preview} relative z-10 flex items-center justify-center`}>
                    <StepVisual stepIndex={idx} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
