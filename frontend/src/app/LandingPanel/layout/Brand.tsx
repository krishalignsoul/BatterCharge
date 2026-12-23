"use client";

import Link from "next/link";
import { siteConfig } from "@/config/landingpanel/site.config";
import { LANDING_ROUTES } from "@/constants/routes";

export default function Brand({ onClick }: { onClick: () => void }) {
  return (
    <Link
      href={LANDING_ROUTES.home}
      onClick={onClick}
      className="flex items-center gap-2.5 lg:justify-self-start min-[119rem]:justify-self-end min-[119rem]:mr-3 lg:gap-2 xl:gap-2.5 text-foreground transition-opacity hover:opacity-80"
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
      <span className="text-xl font-bold tracking-tight">{siteConfig.name}</span>
    </Link>
  );
}
