"use client";

import { useState } from "react";
import { RevealOnScroll } from "@/components/common/RevealOnScroll";
import { FAQ_DATA } from "@/constants/LandingPanel";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const totalCount = FAQ_DATA.items.length;
  const activeCount = openIndex === null ? 0 : openIndex + 1;
  const activeNumber = String(activeCount).padStart(2, "0");
  const totalLabel = String(totalCount).padStart(2, "0");
  const progressPercent = (activeCount / totalCount) * 100;

  return (
    <section
      id="faq"
      className="relative border-t border-line bg-transparent py-20 sm:py-28"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Centered Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-5xl">
            {FAQ_DATA.headingDark}{" "}
            <span className="font-bold text-brand-heading">
              {FAQ_DATA.headingAccent}
            </span>
          </h2>
        </div>

        {/* Counter + Progress Bar */}
        <div className="mb-6 flex items-center gap-4">
          <span className="shrink-0 font-sans text-xs font-semibold tracking-wider text-brand-ink">
            {activeNumber}{" "}
            <span className="text-body/65">/ {totalLabel}</span>
          </span>
          <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-line">
            <div
              style={{ width: `${progressPercent}%` }}
              className="h-full rounded-full bg-brand transition-all duration-500 ease-out"
            />
          </div>
        </div>

        {/* Numbered FAQ List */}
        <div className="divide-y divide-line border-b border-line">
          {FAQ_DATA.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <div key={item.question} className="group">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <div className="flex items-baseline gap-5 sm:gap-7">
                    <span
                      className={`font-sans text-xl font-bold transition-colors sm:text-2xl ${
                        isOpen
                          ? "text-brand-ink"
                          : "text-body/35 group-hover:text-brand-ink"
                      }`}
                    >
                      {num}
                    </span>
                    <span
                      className={`text-sm font-bold transition-colors sm:text-lg ${
                        isOpen
                          ? "text-brand-ink"
                          : "text-foreground group-hover:text-brand-ink"
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all duration-300 ${
                      isOpen
                        ? "bg-brand text-foreground"
                        : "border border-foreground/15 bg-background text-body group-hover:border-brand group-hover:text-brand-ink"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen ? (
                  <div className="pb-6 pl-11 text-xs leading-relaxed text-body/80 sm:pl-14 sm:text-sm">
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </RevealOnScroll>
    </section>
  );
}
