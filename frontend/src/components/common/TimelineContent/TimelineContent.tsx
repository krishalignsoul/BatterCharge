"use client";

import { useInViewOnce } from "@/hooks/common/useInViewOnce";
import type React from "react";

type TimelineContentProps = {
  as?: React.ElementType;
  animationNum?: number;
  timelineRef: React.RefObject<HTMLElement | null>;
  className?: string;
  children: React.ReactNode;
};

export function TimelineContent({
  as: Component = "div",
  animationNum = 0,
  timelineRef,
  className = "",
  children,
}: TimelineContentProps) {
  const visible = useInViewOnce(timelineRef, 0.12);

  return (
    <Component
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
