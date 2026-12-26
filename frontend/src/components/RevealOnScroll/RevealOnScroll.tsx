"use client";

import React, { useRef } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export interface RevealOnScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  delayMs?: number;
}

/** Slides content up and fades it in once when it scrolls into view. */
export function RevealOnScroll({
  delayMs = 0,
  className,
  style,
  children,
  ...props
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.14 });

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms`, ...style }}
      className={cn(
        "transition-all duration-700 ease-out",
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default RevealOnScroll;
