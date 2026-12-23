"use client";

import Image from "next/image";
import { ASSETS } from "@/constants/assets";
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
      <Image
        src={ASSETS.images.batterchargeLogo}
        alt=""
        width={28}
        height={28}
        className="h-7 w-7 shrink-0 object-contain"
      />
      <span className="text-xl font-bold tracking-tight">{siteConfig.name}</span>
    </Link>
  );
}
