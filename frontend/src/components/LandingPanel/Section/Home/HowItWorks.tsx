import Image from "next/image";
import { STEPS_DATA } from "@/constants";

function StepVisual({ stepIndex }: { stepIndex: number }) {
  if (stepIndex === 0) {
    return (
      <div className="relative h-[460px] w-[260px] sm:h-[500px] sm:w-[280px]">
        <Image
          src="/images/how-it-works-phone-1.png"
          alt="BatterCharge mobile app showing nearby EV chargers"
          fill
          priority
          className="object-contain drop-shadow-[0_24px_45px_rgba(16,31,43,0.18)]"
        />
      </div>
    );
  }

  if (stepIndex === 1) {
    return (
      <div className="relative flex h-[470px] w-[245px] flex-col justify-between rounded-[42px] border-[5px] border-[#101F2B] bg-[#F7F9F5] p-3.5 text-[#101F2B] shadow-[-10px_24px_50px_rgba(16,31,43,0.22)] ring-2 ring-[#DCE7E3] [transform:perspective(1100px)_rotateY(-12deg)_rotateX(2deg)]">
        <div>
          <div className="flex items-center justify-between px-2 pt-0.5 text-[10px] font-semibold text-[#101F2B]">
            <span>9:41</span>
            <span className="h-4 w-16 rounded-full bg-[#101F2B]" />
            <span className="text-[9px]">5G</span>
          </div>

          <div className="mt-4 rounded-2xl border border-[#77B028]/60 bg-white p-3">
            <div className="flex items-center justify-between">
              <span className="rounded bg-[#DCE7E3] px-1.5 py-0.5 text-[8px] font-bold uppercase text-[#101F2B]">
                STATION
              </span>
              <span className="text-[10px] font-bold text-[#77B028]">
                60 kW DC
              </span>
            </div>
            <p className="mt-1.5 text-xs font-bold text-[#101F2B]">
              Mantri Mall Charging Station
            </p>
            <p className="text-[10px] text-[#263D47]/75">
              Gun 2 · CCS2 · Available
            </p>
          </div>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-[#263D47]/70">
            Select Duration
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[11px] font-semibold">
            <span className="rounded-xl border border-[#101F2B]/15 bg-white py-2 text-[#263D47]">
              30m
            </span>
            <span className="rounded-xl bg-[#101F2B] py-2 text-[#F7F9F5]">
              1 hr
            </span>
            <span className="rounded-xl border border-[#101F2B]/15 bg-white py-2 text-[#263D47]">
              2 hr
            </span>
          </div>

          <div className="mt-3.5 flex items-center justify-between rounded-xl border border-[#101F2B]/10 bg-[#DCE7E3]/45 px-3 py-2.5 text-xs">
            <span className="text-[#263D47]">Wallet · ₹350</span>
            <span className="font-bold text-[#101F2B]">₹312</span>
          </div>

          <div className="mt-3 rounded-xl bg-[#77B028] py-2.5 text-center text-xs font-bold text-[#F7F9F5]">
            Confirm Booking
          </div>
        </div>

        <div className="flex items-center justify-between rounded-full bg-[#101F2B] px-3 py-2 text-[10px] text-[#DCE7E3]/70">
          <span className="rounded-full bg-[#77B028] px-3 py-1 font-bold text-[#101F2B]">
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
    <div className="relative flex h-[470px] w-[245px] flex-col justify-between rounded-[42px] border-[5px] border-[#101F2B] bg-[#F7F9F5] p-3.5 text-[#101F2B] shadow-[-10px_24px_50px_rgba(16,31,43,0.22)] ring-2 ring-[#DCE7E3] [transform:perspective(1100px)_rotateY(-12deg)_rotateX(2deg)]">
      <div>
        <div className="flex items-center justify-between px-2 pt-0.5 text-[10px] font-semibold text-[#101F2B]">
          <span>9:41</span>
          <span className="h-4 w-16 rounded-full bg-[#101F2B]" />
          <span className="text-[9px]">5G</span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCE7E3] px-2.5 py-1 text-[10px] font-semibold text-[#101F2B]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#77B028]" />
            Charging Live
          </span>
          <span className="text-xs font-bold text-[#77B028]">58 kW</span>
        </div>

        <div className="mt-3 rounded-2xl border border-[#77B028]/60 bg-white p-3.5">
          <p className="text-xs font-bold text-[#101F2B]">
            Mantri Mall Charging Station
          </p>
          <p className="mt-0.5 text-[10px] text-[#263D47]/75">
            Gun 2 · ₹18 / kWh
          </p>

          <div className="mt-4">
            <div className="flex justify-between text-[11px] font-semibold text-[#101F2B]">
              <span>Battery Level</span>
              <span className="text-[#77B028]">78%</span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#DCE7E3]">
              <div className="h-full w-4/5 rounded-full bg-[#77B028]" />
            </div>
            <p className="mt-1.5 text-[10px] text-[#263D47]/70">
              14 mins remaining to 80%
            </p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-xl border border-[#101F2B]/10 bg-white p-2.5">
            <p className="text-[9px] uppercase text-[#263D47]/70">Delivered</p>
            <p className="mt-0.5 text-sm font-bold text-[#101F2B]">12.1 kWh</p>
          </div>
          <div className="rounded-xl border border-[#101F2B]/10 bg-white p-2.5">
            <p className="text-[9px] uppercase text-[#263D47]/70">Amount</p>
            <p className="mt-0.5 text-sm font-bold text-[#101F2B]">₹ 218</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-full bg-[#101F2B] px-3 py-2 text-[10px] text-[#DCE7E3]/70">
        <span>Home</span>
        <span>Map</span>
        <span className="rounded-full bg-[#77B028] px-3 py-1 font-bold text-[#101F2B]">
          Live
        </span>
        <span>User</span>
      </div>
    </div>
  );
}

const STEP_META = [
  {
    badge: "01 · LOCATE",
    cardBg: "bg-[#EEF4F1]",
    stickyTop: "lg:top-20",
    zIndex: "z-10",
    highlight: "5,000+ live chargers across 100+ cities in one map",
  },
  {
    badge: "02 · RESERVE",
    cardBg: "bg-[#F2F7EA]",
    stickyTop: "lg:top-24",
    zIndex: "z-20",
    highlight: "Lock your exact CCS2 gun & slot before you arrive",
  },
  {
    badge: "03 · CHARGE",
    cardBg: "bg-[#EDF1F3]",
    stickyTop: "lg:top-28",
    zIndex: "z-30",
    highlight: "Real-time kW telemetry & 1-tap UPI/wallet settlement",
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-x-clip border-t border-[#101F2B]/10 bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-14 text-center">
          <h2 className="text-4xl font-normal tracking-[-0.025em] text-[#101F2B] sm:text-5xl">
            How It{" "}
            <span className="font-serif italic font-normal text-[#77B028]">
              Works
            </span>
          </h2>
        </div>

        {/* Clay-Style Sticky Stacked Deck of Cards */}
        <div className="relative flex flex-col gap-10 pb-6">
          {STEPS_DATA.steps.map((item, idx) => {
            const meta = STEP_META[idx] ?? STEP_META[0];
            return (
              <div
                key={item.step}
                className={`lg:sticky ${meta.stickyTop} ${meta.zIndex} grid min-h-[540px] grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-[#101F2B]/12 ${meta.cardBg} shadow-[0_-12px_40px_rgba(16,31,43,0.08)] lg:grid-cols-12`}
              >
                {/* Left Content Column */}
                <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-6">
                  <div>
                    {/* 3-Step Progress Pill Motif + Badge */}
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#101F2B] px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#F7F9F5]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#77B028]" />
                        {meta.badge}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {STEPS_DATA.steps.map((s, sIdx) => (
                          <span
                            key={s.step}
                            className={`h-1.5 rounded-full transition-all ${
                              sIdx === idx
                                ? "w-5 bg-[#77B028]"
                                : "w-1.5 bg-[#101F2B]/20"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="mt-6 text-3xl font-bold tracking-tight text-[#101F2B] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-[#263D47]/85 sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-10 border-t border-[#101F2B]/10 pt-5">
                    <p className="text-xs font-semibold text-[#263D47]">
                      {meta.highlight}
                    </p>
                  </div>
                </div>

                {/* Right Media Showcase Column */}
                <div className="relative flex min-h-[460px] items-center justify-center overflow-hidden border-t border-[#101F2B]/10 bg-[#DCE7E3]/45 p-6 sm:min-h-[540px] lg:col-span-6 lg:border-l lg:border-t-0">
                  {/* Subtle Grid Box Background */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(16,31,43,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,31,43,0.06)_1px,transparent_1px)] bg-[size:48px_52px] [mask-image:radial-gradient(ellipse_80%_65%_at_50%_0%,#000_75%,transparent_110%)]"
                  />
                  {/* Subtle Ambient Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#77B028]/15 blur-3xl"
                  />
                  <div className="relative z-10 flex items-center justify-center">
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
