import { howItWorks } from "@/content/LandingPanel/Home/howItWorks";
import type { CSSProperties } from "react";
import Container from "@/components/Container/Container";
import AppPreview from "@/components/AppPreview/AppPreview";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-label={howItWorks.subtitle}
      className="bc-how-section relative overflow-x-clip border-t border-line"
    >
      <Container className="bc-how-deck flex flex-col">
        {howItWorks.steps.map((item, idx) => {
          return (
            <div
              key={item.step}
              className="bc-how-step"
              style={{ "--step": idx, "--remaining": howItWorks.steps.length - idx - 1 } as CSSProperties}
            >
              {idx === 0 && (
                <div className="bc-how-heading">
                  <h2 className="text-h1 max-sm:text-title font-bold tracking-[-0.025em] text-foreground">
                    {howItWorks.heading} <span className="text-brand-heading">{howItWorks.highlight}</span>
                  </h2>
                </div>
              )}
              <div className={`bc-how-card grid grid-cols-1 items-stretch overflow-hidden rounded-panel border border-line ${item.cardBg} shadow-[0_-12px_40px_color-mix(in_srgb,_var(--color-foreground)_8%,_transparent)] lg:min-h-[540px] lg:grid-cols-12`}>
                {/* Left Content Column */}
                <div className="bc-how-copy flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-12">
                  <div>
                    {/* Step label and progress */}
                    <div className="flex items-center gap-3">
                      <span className="font-sans text-small font-bold tracking-wider text-foreground">
                        {item.step} · {item.badge}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {howItWorks.steps.map((s, sIdx) => (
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

                    <h3 className="mt-4 text-h3 lg:mt-6 font-bold tracking-tight text-foreground sm:text-h2 lg:text-[42px] lg:leading-[1.12]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-md lg:mt-4 text-paragraph leading-relaxed text-body/85">
                      {item.description}
                    </p>
                  </div>

                  <div className="bc-how-highlight mt-5 border-t border-foreground/10 pt-3 lg:mt-10 lg:pt-5">
                    <p className="text-caption font-semibold text-body">
                      {item.highlight}
                    </p>
                  </div>
                </div>

                {/* Right Media Showcase Column */}
                <div className="bc-how-media relative flex items-center justify-center overflow-hidden border-t border-foreground/10 bg-line/45 p-4 lg:min-h-[540px] lg:p-6 lg:col-span-6 lg:border-l lg:border-t-0">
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
                  <div className="bc-how-preview relative z-10 flex items-center justify-center">
                    <AppPreview stepIndex={idx} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </Container>
    </section>
  );
}
