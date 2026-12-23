"use client";

import { useState } from "react";
import { RevealOnScroll } from "@/components/RevealOnScroll/RevealOnScroll";
import { faq } from "@/content/LandingPanel/Home/faq";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const totalCount = faq.items.length;
  const activeCount = openIndex === null ? 0 : openIndex + 1;
  const activeNumber = String(activeCount).padStart(2, "0");
  const totalLabel = String(totalCount).padStart(2, "0");
  const progressPercent = (activeCount / totalCount) * 100;

  return (
    <section
      id="faq"
      aria-label={faq.badge}
      className="relative border-t border-line bg-transparent py-20 sm:py-28"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Centered Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-5xl">
            {faq.headingDark}{" "}
            <span className="font-bold text-brand-heading">
              {faq.headingAccent}
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-body/80 sm:text-base">{faq.subtitle}</p>
        </div>

        {/* Desktop Counter + Horizontal Progress Bar */}
        <div className="mb-6 hidden items-center gap-4 sm:flex">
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

        {/* FAQ Content: Left vertical progress bar on mobile + numbered questions */}
        <div className="flex items-stretch gap-3 sm:block">
          {/* Mobile Vertical Counter + Progress Bar */}
          <div
            aria-hidden="true"
            className="flex w-9 shrink-0 flex-col items-center gap-2.5 pt-7 pb-6 sm:hidden"
          >
            <span className="font-sans text-[10px] font-semibold leading-none tracking-tight text-brand-ink">
              {activeNumber}
              <span className="text-body/65">/{totalLabel}</span>
            </span>
            <div className="w-0.5 flex-1 overflow-hidden rounded-full bg-line">
              <div
                style={{ height: `${progressPercent}%` }}
                className="w-full rounded-full bg-brand transition-all duration-500 ease-out"
              />
            </div>
          </div>

          {/* Numbered FAQ List */}
          <div className="min-w-0 flex-1 divide-y divide-line border-b border-line">
            {faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <div key={item.question} className="group">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center py-5 text-left sm:py-6"
                  >
                    <div className="flex items-baseline gap-3.5 sm:gap-7">
                      <span
                        className={`font-sans text-lg font-bold transition-colors sm:text-2xl ${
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
                  </button>

                  {isOpen ? (
                    <div className="pb-5 pl-9 text-xs leading-relaxed text-body/80 sm:pb-6 sm:pl-14 sm:text-sm">
                      {item.answer}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
