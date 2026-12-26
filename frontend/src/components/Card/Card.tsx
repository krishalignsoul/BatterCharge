import React from "react";
import { themeConfig } from "@/config/landingpanel/theme.config";
import { cn } from "@/lib/utils";

export type CardVariant = "white" | "dark" | "green" | "outlined";
export type CardSize = "none" | "sm" | "md" | "lg";
export type CardRadius = "md" | "lg";
export type CardElement = "div" | "article" | "section" | "li";

export interface CardStyleOptions {
  variant?: CardVariant;
  size?: CardSize;
  radius?: CardRadius;
  className?: string;
}

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  as?: CardElement;
  variant?: CardVariant;
  size?: CardSize;
  radius?: CardRadius;
}

const variantStyles: Record<CardVariant, string> = {
  white:
    "border border-line bg-surface text-foreground shadow-panel",

  dark:
    "border border-foreground bg-foreground text-background",

  green:
    "border border-brand-ink bg-brand-ink text-background",

  // The page sets the background.
  outlined:
    "border border-line shadow-panel",
};

const sizeStyles: Record<CardSize, string> = {
  none: "",
  sm: "p-3 sm:p-5 lg:p-7",
  md: "p-3.5 sm:p-6",
  lg: "p-5 sm:p-10 xl:p-12",
};

const radiusStyles: Record<CardRadius, string> = {
  md: "rounded-[18px] sm:rounded-panel",
  lg: "rounded-panel",
};

/** Shared card class generator, also used by components that render their own element, such as TimelineContent. */
export function getCardClassName({
  variant = themeConfig.defaultCardVariant,
  size = themeConfig.defaultCardSize,
  radius = themeConfig.defaultCardRadius,
  className,
}: CardStyleOptions = {}) {
  return cn(variantStyles[variant], sizeStyles[size], radiusStyles[radius], className);
}

/** Shared card container controlling surface variant, padding size, and corner radius. */
export function Card({
  as: Component = "div",
  variant,
  size,
  radius,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <Component className={getCardClassName({ variant, size, radius, className })} {...props}>
      {children}
    </Component>
  );
}

export default Card;
