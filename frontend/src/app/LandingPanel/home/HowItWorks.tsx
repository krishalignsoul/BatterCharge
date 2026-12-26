import { howItWorks } from "@/content/LandingPanel/Home/howItWorks";
import type { CSSProperties } from "react";
import Container from "@/components/Container/Container";
import AppPreview from "@/components/AppPreview/AppPreview";
import StepCard from "@/components/Card/StepCard";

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
              <StepCard
                step={item.step}
                badge={item.badge}
                title={item.title}
                description={item.description}
                highlight={item.highlight}
                stepIndex={idx}
                totalSteps={howItWorks.steps.length}
                className={item.cardBg}
              >
                <AppPreview stepIndex={idx} />
              </StepCard>
            </div>
          );
        })}
      </Container>
    </section>
  );
}
