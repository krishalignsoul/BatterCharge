import type { CSSProperties } from "react";
import { AppPreview } from "@/components/common/AppPreview";
import styles from "@/styles/LandingPanel/Section/Home/HowItWorks.module.css";
import { HOW_IT_WORKS_META, STEPS_DATA } from "@/constants/LandingPanel";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className={`${styles.section} relative overflow-x-clip border-t border-line`}
    >
      <div className={`${styles.deck} mx-auto flex max-w-7xl flex-col px-4 sm:px-8`}>
        {STEPS_DATA.steps.map((item, idx) => {
          const meta = HOW_IT_WORKS_META[idx] ?? HOW_IT_WORKS_META[0];
          return (
            <div
              key={item.step}
              className={styles.step}
              style={{ "--step": idx, "--remaining": STEPS_DATA.steps.length - idx - 1 } as CSSProperties}
            >
              {idx === 0 && (
                <div className={styles.heading}>
                  <h2 className="text-4xl font-bold tracking-[-0.025em] text-foreground sm:text-5xl">
                    How It <span className="text-brand-heading">Works</span>
                  </h2>
                </div>
              )}
              <div className={`${styles.card} grid min-h-[540px] grid-cols-1 items-stretch overflow-hidden rounded-panel border border-line ${meta.cardBg} shadow-[0_-12px_40px_color-mix(in_srgb,_var(--color-foreground)_8%,_transparent)] lg:grid-cols-12`}>
                {/* Left Content Column */}
                <div className={`${styles.copy} flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-12`}>
                  <div>
                    {/* Step label and progress */}
                    <div className="flex items-center gap-3">
                      <span className="font-sans text-[11px] font-bold tracking-wider text-foreground">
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

                  <div className={`${styles.highlight} mt-5 border-t border-foreground/10 pt-3 lg:mt-10 lg:pt-5`}>
                    <p className="text-xs font-semibold text-body">
                      {meta.highlight}
                    </p>
                  </div>
                </div>

                {/* Right Media Showcase Column */}
                <div className={`${styles.media} relative flex items-center justify-center overflow-hidden border-t border-foreground/10 bg-line/45 p-4 lg:min-h-[540px] lg:p-6 lg:col-span-6 lg:border-l lg:border-t-0`}>
                  {/* Subtle Grid Box Background */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-grid-lines [mask-image:radial-gradient(ellipse_80%_65%_at_50%_0%,currentColor_75%,transparent_110%)]"
                  />
                  {/* Subtle Ambient Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-3xl"
                  />
                  <div className={`${styles.preview} relative z-10 flex items-center justify-center`}>
                    <AppPreview stepIndex={idx} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
