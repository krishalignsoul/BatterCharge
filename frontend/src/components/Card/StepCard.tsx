import React from "react";
import { cn } from "@/lib/utils";

export interface StepCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Number shown before the badge, such as "01". */
  step: string;
  badge: string;
  title: string;
  description: string;
  /** Short line at the bottom of the text side. */
  highlight: string;
  /** Position of this card in the group, starting at 0. */
  stepIndex: number;
  totalSteps: number;
  /** Shown on the right side, such as a phone preview. */
  children: React.ReactNode;
}

interface StepProgressProps {
  stepIndex: number;
  totalSteps: number;
}

function StepProgress({ stepIndex, totalSteps }: StepProgressProps) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: totalSteps }, (_, index) => (
        <span
          key={index}
          className={cn(
            "h-1.5 rounded-full transition-all",
            index === stepIndex ? "w-5 bg-brand" : "w-1.5 bg-foreground/20"
          )}
        />
      ))}
    </div>
  );
}

/** Wide card for one step of a process, with text on the left and a preview on the right. Set the background with className. */
export function StepCard({
  step,
  badge,
  title,
  description,
  highlight,
  stepIndex,
  totalSteps,
  className,
  children,
  ...props
}: StepCardProps) {
  return (
    <div
      className={cn(
        "bc-how-card grid grid-cols-1 items-stretch overflow-hidden rounded-panel border border-line shadow-[0_-12px_40px_color-mix(in_srgb,_var(--color-foreground)_8%,_transparent)] lg:min-h-[540px] lg:grid-cols-12",
        className
      )}
      {...props}
    >
      {/* Text side */}
      <div className="bc-how-copy flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-12">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-sans text-small font-bold tracking-wider text-foreground">
              {step} · {badge}
            </span>
            <StepProgress stepIndex={stepIndex} totalSteps={totalSteps} />
          </div>

          <h3 className="mt-4 text-h3 lg:mt-6 font-bold tracking-tight text-foreground sm:text-h2 lg:text-[42px] lg:leading-[1.12]">
            {title}
          </h3>
          <p className="mt-3 max-w-md lg:mt-4 text-paragraph leading-relaxed text-body/85">
            {description}
          </p>
        </div>

        <div className="bc-how-highlight mt-5 border-t border-foreground/10 pt-3 lg:mt-10 lg:pt-5">
          <p className="text-caption font-semibold text-body">{highlight}</p>
        </div>
      </div>

      {/* Preview side */}
      <div className="bc-how-media relative flex items-center justify-center overflow-hidden border-t border-foreground/10 bg-line/45 p-4 lg:min-h-[540px] lg:p-6 lg:col-span-6 lg:border-l lg:border-t-0">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-lines [mask-image:radial-gradient(ellipse_80%_65%_at_50%_0%,currentColor_75%,transparent_110%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-3xl"
        />
        <div className="bc-how-preview relative z-10 flex items-center justify-center">
          {children}
        </div>
      </div>
    </div>
  );
}

export default StepCard;
