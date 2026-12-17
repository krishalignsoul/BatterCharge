"use client";

import { useInViewOnce } from "@/hooks/common/useInViewOnce";
import { useRef, type ElementType, type RefObject, type ReactNode } from "react";

type TimelineContentProps = {
  as?: ElementType;
  animationNum?: number;
  timelineRef?: RefObject<HTMLElement | null>;
  rootMargin?: string;
  className?: string;
  children: ReactNode;
};

export function TimelineContent({
  as: Component = "div",
  animationNum = 0,
  timelineRef,
  rootMargin,
  className = "",
  children,
}: TimelineContentProps) {
  const itemRef = useRef<HTMLElement>(null);
  const visible = useInViewOnce(timelineRef ?? itemRef, 0.12, rootMargin);

  return (
    <Component
      ref={timelineRef ? undefined : itemRef}
      style={{ transitionDelay: `${animationNum * 110}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible
          ? "translate-y-0 opacity-100 blur-0"
          : "-translate-y-4 opacity-0 blur-[6px]"
      } ${className}`}
    >
      {children}
    </Component>
  );
}
