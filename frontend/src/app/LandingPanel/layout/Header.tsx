"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { Download } from "lucide-react";
import Link from "next/link";
import CommonHeader from "@/components/Header/Header";
import { headerCtaConfig, navigationConfig } from "@/config/landingpanel/navigation.config";
import { headerContent } from "@/content/LandingPanel";
import Brand from "./Brand";

const { partner, download } = headerCtaConfig;

export default function Header() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <CommonHeader
      brand={<Brand />}
      navigation={navigationConfig}
      labels={{ navigation: headerContent.primary, open: headerContent.open, close: headerContent.close }}
      actions={
        <>
          <Link
            href={partner.href}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-foreground/20 px-4 text-foreground transition-colors hover:border-brand hover:text-brand-ink lg:min-h-10 lg:px-2 min-[87.5rem]:px-3"
          >
            {partner.label}
          </Link>
          <Link
            href={download.href}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-foreground px-4 text-background transition-colors hover:bg-body lg:min-h-10 lg:px-2 min-[87.5rem]:px-3"
          >
            <Download size={15} aria-hidden className="lg:hidden min-[87.5rem]:block" />
            <span className="lg:hidden min-[87.5rem]:inline">{download.label}</span>
            <span className="hidden lg:inline min-[87.5rem]:hidden">{download.shortLabel}</span>
          </Link>
        </>
      }
    />
  );
}
