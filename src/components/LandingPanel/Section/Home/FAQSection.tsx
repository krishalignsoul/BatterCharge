"use client";

import { useState } from "react";
import { RevealOnScroll } from "@/components/common";
import { FAQ_DATA } from "@/constants";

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
      className="relative border-t border-[#101F2B]/10 bg-transparent py-20 sm:py-28"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Centered Header */}
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#101F2B]/12 bg-[#DCE7E3]/60 px-3.5 py-1 text-xs font-semibold text-[#101F2B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#77B028]" />
            {FAQ_DATA.badge}
          </span>

          <h2 className="mt-4 text-3xl font-normal tracking-[-0.025em] text-[#101F2B] sm:text-5xl">
            {FAQ_DATA.headingDark}{" "}
            <span className="font-serif italic font-normal text-[#77B028]">
              {FAQ_DATA.headingAccent}
            </span>
          </h2>
        </div>

        {/* Counter + Progress Bar */}
        <div className="mb-6 flex items-center gap-4">
          <span className="shrink-0 font-mono text-xs font-semibold tracking-wider text-[#77B028]">
            {activeNumber}{" "}
            <span className="text-[#263D47]/65">/ {totalLabel}</span>
          </span>
          <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-[#DCE7E3]">
            <div
              style={{ width: `${progressPercent}%` }}
              className="h-full rounded-full bg-[#77B028] transition-all duration-500 ease-out"
            />
          </div>
        </div>

        {/* Numbered FAQ List */}
        <div className="divide-y divide-[#101F2B]/10">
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
                      className={`font-mono text-xl font-bold transition-colors sm:text-2xl ${
                        isOpen
                          ? "text-[#77B028]"
                          : "text-[#263D47]/35 group-hover:text-[#77B028]"
                      }`}
                    >
                      {num}
                    </span>
                    <span
                      className={`text-sm font-bold transition-colors sm:text-lg ${
                        isOpen
                          ? "text-[#77B028]"
                          : "text-[#101F2B] group-hover:text-[#77B028]"
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all duration-300 ${
                      isOpen
                        ? "bg-[#77B028] text-[#F7F9F5]"
                        : "border border-[#101F2B]/15 bg-[#F7F9F5] text-[#263D47] group-hover:border-[#77B028] group-hover:text-[#77B028]"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen ? (
                  <div className="pb-6 pl-11 text-xs leading-relaxed text-[#263D47]/80 sm:pl-14 sm:text-sm">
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
