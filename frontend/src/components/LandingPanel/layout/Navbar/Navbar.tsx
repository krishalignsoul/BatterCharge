"use client";

import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { BRAND } from "@/constants/common";
import { HERO_SECTION_DATA, LANDING_ROUTES, NAV_ITEMS } from "@/constants/LandingPanel";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-foreground/10 bg-background">
      <div className="relative mx-auto flex min-h-16 max-w-7xl items-center justify-between px-4 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] min-[116rem]:max-w-none min-[116rem]:grid-cols-[1fr_var(--container-7xl)_1fr] min-[116rem]:px-0">
        <Link
          href={LANDING_ROUTES.HOME}
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 lg:justify-self-start min-[116rem]:justify-self-end min-[116rem]:mr-3 lg:gap-2 xl:gap-2.5 text-foreground transition-opacity hover:opacity-80"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-foreground text-brand">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              stroke="currentColor"
              strokeWidth={2.3}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight">{BRAND.name}</span>
        </Link>

        <nav
          id="primary-navigation"
          aria-label="Primary"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-foreground/10 bg-background px-4 pb-3 text-sm font-medium text-body sm:px-8 max-h-[calc(100dvh-4rem)] overflow-y-auto lg:static lg:contents`}
        >
          <div className="flex flex-col lg:flex-row lg:justify-center lg:gap-6 lg:text-xs xl:gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-brand-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold lg:mt-0 lg:flex-nowrap lg:justify-self-end min-[116rem]:justify-self-start min-[116rem]:ml-3 lg:gap-1.5 lg:whitespace-nowrap lg:text-[11px] min-[87.5rem]:gap-2 min-[87.5rem]:text-xs">
            <Link
              href={LANDING_ROUTES.PARTNER}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-foreground/20 px-4 text-foreground transition-colors hover:border-brand hover:text-brand-ink lg:min-h-10 lg:px-2 min-[87.5rem]:px-3"
            >
              Partner with us
            </Link>
            <Link
              href={LANDING_ROUTES.DOWNLOAD}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-foreground px-4 text-background transition-colors hover:bg-body lg:min-h-10 lg:px-2 min-[87.5rem]:px-3"
            >
              <Download size={15} aria-hidden className="lg:hidden min-[87.5rem]:block" />
              <span className="lg:hidden min-[87.5rem]:inline">{HERO_SECTION_DATA.primaryCtaLabel}</span>
              <span className="hidden lg:inline min-[87.5rem]:hidden">Download</span>
            </Link>
          </div>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-controls="primary-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex size-11 items-center justify-center rounded-full text-foreground hover:bg-line lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
