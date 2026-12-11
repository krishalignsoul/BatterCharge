"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
          {/* iPhone Status Bar & Dynamic Island */}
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

        {/* Bottom Dark Nav Pill */}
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
        {/* iPhone Status Bar & Dynamic Island */}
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

      {/* Bottom Dark Nav Pill */}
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

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      if (progress < 0.34) {
        setActiveStep(0);
      } else if (progress < 0.68) {
        setActiveStep(1);
      } else {
        setActiveStep(2);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="how-it-works"
      className="relative border-t border-[#101F2B]/10 bg-transparent"
    >
      {/* Desktop: Scroll-Reveal Content A (Stacked Steps Left, Floating Phone Right) */}
      <div ref={trackRef} className="relative hidden lg:block lg:h-[185vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="mx-auto w-full max-w-7xl px-8">
            {/* Centered Title */}
            <div className="mb-10 text-center">
              <h2 className="text-5xl font-normal tracking-[-0.025em] text-[#101F2B]">
                How It{" "}
                <span className="font-serif italic font-normal text-[#77B028]">
                  Works
                </span>
              </h2>
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Left Column: All 3 Numbered Steps */}
              <div className="divide-y divide-[#101F2B]/12 border-y border-[#101F2B]/12 lg:col-span-6">
                {STEPS_DATA.steps.map((item, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`group relative flex w-full items-start gap-8 py-8 text-left transition-opacity duration-300 ${
                        isActive
                          ? "opacity-100"
                          : "opacity-35 hover:opacity-75"
                      }`}
                    >
                      <span
                        className={`absolute left-0 top-0 h-[2px] bg-[#77B028] transition-all duration-500 ${
                          isActive ? "w-full" : "w-0"
                        }`}
                      />

                      <span
                        className={`pt-1 font-mono text-sm font-bold transition-colors ${
                          isActive ? "text-[#77B028]" : "text-[#263D47]"
                        }`}
                      >
                        {item.step}
                      </span>

                      <div>
                        <h3 className="text-2xl font-bold tracking-tight text-[#101F2B]">
                          {item.title}
                        </h3>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-[#263D47]/85">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Floating Phone Only (No Outer Card Box) */}
              <div className="relative h-[520px] overflow-hidden bg-transparent lg:col-span-6">
                {STEPS_DATA.steps.map((item, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <div
                      key={item.step}
                      className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? "z-20 translate-y-0 opacity-100"
                          : idx < activeStep
                            ? "pointer-events-none z-10 -translate-y-full opacity-0"
                            : "pointer-events-none z-10 translate-y-full opacity-0"
                      }`}
                    >
                      <StepVisual stepIndex={idx} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Interactive Steps + Floating Phone Only */}
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 lg:hidden">
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-normal tracking-[-0.025em] text-[#101F2B]">
            How It{" "}
            <span className="font-serif italic font-normal text-[#77B028]">
              Works
            </span>
          </h2>
        </div>

        <div className="divide-y divide-[#101F2B]/12 border-y border-[#101F2B]/12">
          {STEPS_DATA.steps.map((item, idx) => {
            const isActive = activeStep === idx;
            return (
              <div key={item.step} className="py-6">
                <button
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`flex w-full items-start gap-5 text-left transition-opacity ${
                    isActive ? "opacity-100" : "opacity-45"
                  }`}
                >
                  <span
                    className={`pt-0.5 font-mono text-xs font-bold ${
                      isActive ? "text-[#77B028]" : "text-[#263D47]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#101F2B]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#263D47]/80">
                      {item.description}
                    </p>
                  </div>
                </button>

                {isActive ? (
                  <div className="mt-6 flex items-center justify-center bg-transparent">
                    <StepVisual stepIndex={idx} />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
