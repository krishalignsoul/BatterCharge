import React, { forwardRef } from "react";
import Link from "next/link";
import { themeConfig } from "@/config/landingpanel/theme.config";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "outlined";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: never;
}

export interface ButtonLinkProps extends React.ComponentPropsWithoutRef<typeof Link> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const baseStyles =
  "inline-flex cursor-pointer items-center justify-center rounded-full font-[family-name:var(--font-button)] font-semibold transition-[color,background-color,border-color,translate] duration-300 motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none disabled:pointer-events-none disabled:opacity-60";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-foreground text-background shadow-md hover:bg-body motion-safe:[&>svg:last-child]:transition-transform motion-safe:[&>svg:last-child]:duration-300 motion-safe:hover:[&>svg:last-child]:translate-x-1",

  outlined:
    "border border-foreground/20 bg-background text-foreground hover:border-brand hover:text-brand-ink",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "gap-2 px-4 py-2.5 text-caption",
  md: "gap-2 px-6 py-3.5 text-button",
  lg: "gap-3 px-6 py-3.5 text-copy",
};

/** Shared button class generator used by both Button and ButtonLink. */
export function getButtonClassName({
  variant = themeConfig.defaultButtonVariant,
  size = themeConfig.defaultButtonSize,
  className,
}: ButtonStyleOptions = {}) {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], className);
}

/** Link styled identically to Button so CTA links stay in sync. */
export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ variant, size, children, className, ...props }, ref) => {
    return (
      <Link ref={ref} className={getButtonClassName({ variant, size, className })} {...props}>
        {children}
      </Link>
    );
  }
);

ButtonLink.displayName = "ButtonLink";

/** Reusable BatterCharge button. Pass href to render it as a ButtonLink. */
export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps | ButtonLinkProps>(
  (props, ref) => {
    if (props.href !== undefined) {
      return <ButtonLink ref={ref as React.Ref<HTMLAnchorElement>} {...props} />;
    }

    const { variant, size, children, className, type = "button", ...buttonProps } = props;

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        className={getButtonClassName({ variant, size, className })}
        {...buttonProps}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
