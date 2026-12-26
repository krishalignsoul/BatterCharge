"use client";

import React, { useRef } from "react";
import { useInView, type UseInViewOptions } from "framer-motion";
import { cn } from "@/lib/utils";

export interface TimelineContentProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  /** Position in a group. Each step starts 110ms after the one before it. */
  animationNum?: number;
  /** Starts the animation when this element is in view, instead of the content itself. */
  timelineRef?: React.RefObject<HTMLElement | null>;
  rootMargin?: UseInViewOptions["margin"];
}

/** Fades content in once when it scrolls into view. */
export function TimelineContent({
  as: Component = "div",
  animationNum = 0,
  timelineRef,
  rootMargin,
  className,
  style,
  children,
  ...props
}: TimelineContentProps) {
  const itemRef = useRef<HTMLElement>(null);
  const visible = useInView(timelineRef ?? itemRef, {
    once: true,
    amount: 0.12,
    margin: rootMargin,
  });

  return (
    <Component
      ref={timelineRef ? undefined : itemRef}
      style={{ transitionDelay: `${animationNum * 110}ms`, ...style }}
      className={cn(
        "transition-all duration-700 ease-out",
        visible ? "translate-y-0 opacity-100 blur-0" : "-translate-y-4 opacity-0 blur-[6px]",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export default TimelineContent;
