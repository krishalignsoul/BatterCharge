import Link from "next/link";
import { BRAND, LANDING_ROUTES, NAV_ITEMS } from "@/constants";

export function Navbar() {
  return (
    <header className="relative z-10 border-b border-[#101F2B]/10 bg-transparent">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link
          href={LANDING_ROUTES.HOME}
          className="flex items-center gap-2.5 text-[#101F2B] transition-opacity hover:opacity-80"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#101F2B] text-[#77B028]">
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
          aria-label="Primary"
          className="hidden h-full items-center gap-8 px-10 text-xs font-medium text-[#263D47] md:flex"
        >
          {NAV_ITEMS.map((item, idx) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-1.5 transition-colors hover:text-[#101F2B]"
            >
              <span>{item.label}</span>
              {item.badge ? (
                <span className="rounded-full bg-[#DCE7E3] px-1.5 py-0.5 text-[10px] font-semibold leading-none text-[#101F2B]">
                  {item.badge}
                </span>
              ) : null}
              {idx === 0 || idx === 3 ? (
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-[#263D47]/60"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="flex items-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#101F2B]/12 bg-[#DCE7E3]/50 px-3 py-1.5 text-xs font-medium text-[#101F2B]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-3.5 w-3.5 text-[#101F2B]"
              stroke="currentColor"
              strokeWidth={1.8}
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
            </svg>
            EN
          </span>
        </div>
      </div>
    </header>
  );
}
