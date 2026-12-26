import React, { forwardRef } from "react";
import { themeConfig } from "@/config/landingpanel/theme.config";
import { cn } from "@/lib/utils";

export type ContainerSize = "sm" | "md" | "lg" | "xl";
export type ContainerGutter = "md" | "lg";

export interface ContainerStyleOptions {
  size?: ContainerSize;
  gutter?: ContainerGutter;
  className?: string;
}

export interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  size?: ContainerSize;
  gutter?: ContainerGutter;
  as?: React.ElementType;
}

const sizeStyles: Record<ContainerSize, string> = {
  sm: "max-w-4xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
};

const gutterStyles: Record<ContainerGutter, string> = {
  md: "px-4 sm:px-8",
  lg: "px-5 sm:px-8",
};

/** Shared container class generator, also used by components that render their own element, such as RevealOnScroll. */
export function getContainerClassName({
  size = themeConfig.defaultContainerSize,
  gutter = themeConfig.defaultContainerGutter,
  className,
}: ContainerStyleOptions = {}) {
  return cn("mx-auto", sizeStyles[size], gutterStyles[gutter], className);
}

/** Shared page-width container controlling max width and side spacing. */
export const Container = forwardRef<HTMLElement, ContainerProps>(
  ({ size, gutter, as: Component = "div", children, className, ...props }, ref) => {
    return (
      <Component ref={ref} className={getContainerClassName({ size, gutter, className })} {...props}>
        {children}
      </Component>
    );
  }
);

Container.displayName = "Container";

export default Container;
