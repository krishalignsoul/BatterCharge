"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { BRAND, LANDING_ROUTES, NAV_ITEMS } from "@/constants";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-foreground/10 bg-background">
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between px-4 sm:px-8">
        <Link
          href={LANDING_ROUTES.HOME}
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 text-foreground transition-opacity hover:opacity-80"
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
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-foreground/10 bg-background px-4 pb-3 text-sm font-medium text-body sm:px-8 md:static md:flex md:flex-row md:gap-5 md:border-0 md:bg-transparent md:p-0 md:text-xs lg:gap-8`}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center transition-colors hover:text-brand-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex h-16 items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/12 bg-line/50 px-3 py-1.5 text-xs font-medium text-foreground">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-3.5 w-3.5 text-foreground"
              stroke="currentColor"
              strokeWidth={1.8}
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
            </svg>
            EN
          </span>
          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-controls="primary-navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex size-11 items-center justify-center rounded-full text-foreground hover:bg-line md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
