"use client";

import { useState } from "react";
import { getContainerClassName } from "@/components/Container/Container";
import RevealOnScroll from "@/components/RevealOnScroll/RevealOnScroll";
import type { FaqItem } from "@/lib/landing.types";
import { cn } from "@/lib/utils";

export interface FAQProps {
  id: string;
  label: string;
  heading: string;
  highlight: string;
  subtitle: string;
  items: readonly FaqItem[];
}

const formatNumber = (value: number) => String(value).padStart(2, "0");

/** Shared list of questions that open one at a time. */
export function FAQ({ id, label, heading, highlight, subtitle, items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const totalCount = items.length;
  const activeCount = openIndex === null ? 0 : openIndex + 1;
  const activeNumber = formatNumber(activeCount);
  const totalLabel = formatNumber(totalCount);
  const progressPercent = (activeCount / totalCount) * 100;

  return (
    <section
      id={id}
      aria-label={label}
      className="relative border-t border-line bg-transparent py-20 sm:py-28"
    >
      <RevealOnScroll className={getContainerClassName()}>
        {/* Centered Header */}
        <div className="mb-12 text-center">
          <h2 className="text-h1 font-bold tracking-[-0.025em] text-foreground">
            {heading}{" "}
            <span className="font-bold text-brand-heading">
              {highlight}
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-paragraph text-body/80">{subtitle}</p>
        </div>

        {/* Desktop Counter + Horizontal Progress Bar */}
        <div className="mb-6 hidden items-center gap-4 sm:flex">
          <span className="shrink-0 font-sans text-caption font-semibold tracking-wider text-brand-ink">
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
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const answerId = `${id}-answer-${idx + 1}`;

              return (
                <div key={item.question} className="group">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center py-5 text-left sm:py-6"
                    >
                      <span className="flex items-baseline gap-3.5 sm:gap-7">
                        <span
                          className={cn(
                            "font-sans text-h6 font-bold transition-colors sm:text-h4",
                            isOpen ? "text-brand-ink" : "text-body/35 group-hover:text-brand-ink"
                          )}
                        >
                          {formatNumber(idx + 1)}
                        </span>
                        <span
                          className={cn(
                            "text-copy font-bold transition-colors sm:text-h6",
                            isOpen ? "text-brand-ink" : "text-foreground group-hover:text-brand-ink"
                          )}
                        >
                          {item.question}
                        </span>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={answerId}
                    hidden={!isOpen}
                    className="pb-5 pl-9 text-caption leading-relaxed text-body/80 sm:pb-6 sm:pl-14 sm:text-copy"
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

export default FAQ;
