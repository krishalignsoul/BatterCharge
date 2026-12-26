"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Container, { type ContainerSize } from "@/components/Container/Container";
import type { NavItem } from "@/lib/landing.types";
import { cn } from "@/lib/utils";

export interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  brand: React.ReactNode;
  navigation: readonly NavItem[];
  actions?: React.ReactNode;
  labels: { navigation: string; open: string; close: string };
  containerSize?: ContainerSize;
  navId?: string;
}

/** Sticky site header with built-in responsive navigation. */
export function Header({
  brand,
  navigation,
  actions,
  labels,
  containerSize,
  navId = "primary-navigation",
  className,
  ...props
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    // Matches the lg breakpoint, where the menu becomes a row.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    const closeOutside = (event: PointerEvent | FocusEvent) => {
      if (!toggle.current?.closest("header")?.contains(event.target as Node)) close();
    };
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  return (
    <header
      className={cn("sticky top-0 z-20 border-b border-foreground/10 bg-background", className)}
      onClick={(event) => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      {...props}
    >
      <Container
        size={containerSize}
        className="relative flex min-h-16 items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] min-[119rem]:max-w-none min-[119rem]:grid-cols-[1fr_var(--container-7xl)_1fr] min-[119rem]:px-0"
      >
        {brand}

        <nav
          id={navId}
          aria-label={labels.navigation}
          className={cn(
            open ? "flex" : "hidden",
            "absolute inset-x-0 top-full flex-col border-b border-foreground/10 bg-background px-4 pb-3 text-navbar-text font-medium text-body sm:px-8 max-h-[calc(100dvh-4rem)] overflow-y-auto lg:static lg:contents"
          )}
        >
          <div className="flex flex-col lg:flex-row lg:justify-center lg:gap-6 xl:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-brand-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>
          {actions && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-navbar-button font-semibold lg:mt-0 lg:flex-nowrap lg:justify-self-end min-[119rem]:justify-self-start min-[119rem]:ml-3 lg:gap-1.5 lg:whitespace-nowrap min-[87.5rem]:gap-2">
              {actions}
            </div>
          )}
        </nav>

        <button
          ref={toggle}
          type="button"
          aria-label={open ? labels.close : labels.open}
          aria-controls={navId}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className="flex size-11 items-center justify-center rounded-full text-foreground hover:bg-line lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>
    </header>
  );
}

export default Header;
