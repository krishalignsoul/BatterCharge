"use client";

import { useEffect, useState } from "react";
import { RevealOnScroll } from "@/components/common";
import { LogoCloud, type LogoItem } from "@/components/ui/logo-cloud-2";
import { PARTNER_HEADER } from "@/constants";

function PartnerLogoMark({ name }: { name: string }) {
  switch (name) {
    case "EICHER":
      return (
        <svg viewBox="0 0 110 36" className="h-6 w-auto" fill="currentColor" aria-label="Eicher">
          <circle cx="16" cy="14" r="9" fill="none" stroke="currentColor" strokeWidth="2.4" />
          <path d="M11 14h10M16 9v10" stroke="currentColor" strokeWidth="2" />
          <text x="30" y="19" fontSize="13" fontWeight="800" letterSpacing="1">
            EICHER
          </text>
        </svg>
      );
    case "TESLA":
      return (
        <svg viewBox="0 0 40 36" className="h-6 w-auto" fill="currentColor" aria-label="Tesla">
          <path d="M20 31l3.2-18.2c3-.2 4.3.7 4.7 2.2 1.8-.9 3.1-2.4 3.5-3.9-4.1-1.7-7.8-2-11.4-2s-7.3.3-11.4 2c.4 1.5 1.7 3 3.5 3.9.4-1.5 1.7-2.4 4.7-2.2L20 31zM8.5 7.4c3.6-1.4 7.6-2 11.5-2s7.9.6 11.5 2l1.2-2.2C28.8 3.6 24.4 3 20 3s-8.8.6-12.7 2.2l1.2 2.2z" />
        </svg>
      );
    case "MERCEDES":
      return (
        <svg viewBox="0 0 36 36" className="h-6 w-auto" fill="none" stroke="currentColor" aria-label="Mercedes-Benz">
          <circle cx="18" cy="18" r="13" strokeWidth="2" />
          <path d="M18 5v13l11 6.5M18 18L7 24.5" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "LOG9":
      return (
        <svg viewBox="0 0 88 32" className="h-5 w-auto" fill="currentColor" aria-label="Log9">
          <text x="4" y="23" fontSize="20" fontWeight="800" fontStyle="italic" letterSpacing="1">
            LOG9
          </text>
        </svg>
      );
    case "BYD":
      return (
        <svg viewBox="0 0 84 36" className="h-6 w-auto" fill="currentColor" aria-label="BYD">
          <ellipse cx="42" cy="18" rx="36" ry="13" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <text x="42" y="22.5" textAnchor="middle" fontSize="14" fontWeight="800" letterSpacing="2">
            BYD
          </text>
        </svg>
      );
    case "STATIQ":
      return (
        <svg viewBox="0 0 100 32" className="h-5 w-auto" fill="currentColor" aria-label="Statiq">
          <path d="M13 6l-6 10h5l-1 10 7-11h-5l0-9z" />
          <text x="24" y="22" fontSize="16" fontWeight="800" letterSpacing="1.2">
            STATIQ
          </text>
        </svg>
      );
    case "ATHER":
      return (
        <svg viewBox="0 0 102 32" className="h-5 w-auto" fill="currentColor" aria-label="Ather">
          <path d="M8 24L16 7l8 17h-4.2l-3.8-8.5L12.2 24H8z" />
          <text x="30" y="22" fontSize="15" fontWeight="700" letterSpacing="2">
            ATHER
          </text>
        </svg>
      );
    case "TATA.ev":
      return (
        <svg viewBox="0 0 108 32" className="h-5 w-auto" fill="currentColor" aria-label="TATA.ev">
          <text x="4" y="22" fontSize="16" fontWeight="800" letterSpacing="1.5">
            TATA
          </text>
          <text x="61" y="22" fontSize="15" fontWeight="500" opacity="0.75">
            .ev
          </text>
        </svg>
      );
    case "CHARGEZONE":
      return (
        <svg viewBox="0 0 138 32" className="h-5 w-auto" fill="currentColor" aria-label="ChargeZone">
          <path d="M14 5L5 20h7l-2 7 11-14h-7l0-8z" />
          <text x="25" y="21" fontSize="13" fontWeight="800" letterSpacing="0.8">
            CHARGEZONE
          </text>
        </svg>
      );
    case "BLUSMART":
      return (
        <svg viewBox="0 0 110 32" className="h-5 w-auto" fill="currentColor" aria-label="BluSmart">
          <rect x="4" y="7" width="100" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="54" y="20.5" textAnchor="middle" fontSize="12" fontWeight="900" letterSpacing="1.5">
            BLUSMART
          </text>
        </svg>
      );
    default:
      return (
        <span className="text-xs font-extrabold uppercase tracking-wider">
          {name}
        </span>
      );
  }
}

const ALL_PARTNERS = [
  "TATA.ev",
  "STATIQ",
  "ATHER",
  "TESLA",
  "BYD",
  "LOG9",
  "MERCEDES",
  "EICHER",
  "CHARGEZONE",
  "BLUSMART",
  "JIO-BP PULSE",
  "GLIDA",
  "BOLT.EARTH",
  "ZEON",
  "VOLTTIC",
  "SHELL",
  "EXICOM",
  "OLA ELECTRIC",
  "CHARZER",
  "KAZAM",
  "FORTUM",
  "GO EGO",
  "SUN MOBILITY",
  "REVOLT",
] as const;

export function PartnerLogos() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setOffset((prev) => (prev + 6) % ALL_PARTNERS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const visibleLogos: LogoItem[] = Array.from({ length: 18 }, (_, i) => {
    const name = ALL_PARTNERS[(offset + i) % ALL_PARTNERS.length];
    return {
      id: `${name}-${offset}-${i}`,
      render: () => <PartnerLogoMark name={name} />,
    };
  });

  return (
    <section
      aria-label="Charging network partners"
      className="overflow-hidden border-t border-[#101F2B]/10 bg-[#F7F9F5] py-16 sm:py-20"
    >
      <RevealOnScroll className="relative z-20 mx-auto max-w-7xl px-4 sm:px-8">
        <div
          data-charging-anchor="ev-ready-heading"
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <h2 className="text-3xl font-normal tracking-[-0.02em] text-[#101F2B] sm:text-5xl sm:leading-[1.15]">
            {PARTNER_HEADER.line1}
            <span className="block">
              <span className="font-serif text-4xl italic font-normal text-[#77B028] sm:text-6xl">
                {PARTNER_HEADER.accent}
              </span>{" "}
              {PARTNER_HEADER.line2End}
            </span>
          </h2>
          <p className="mt-3 text-xs text-[#263D47]/80 sm:text-sm">
            {PARTNER_HEADER.subtitle}
          </p>
        </div>
      </RevealOnScroll>

      {/* Only the 3x6 logo grid sits above the z-[15]/z-[16] charging wire & gun */}
      <div
        data-charging-anchor="partner-grid"
        className="relative z-20 mx-auto max-w-7xl px-4 sm:px-8"
      >
        <div className="bg-[#F7F9F5]">
          <LogoCloud logos={visibleLogos} />
        </div>
      </div>
    </section>
  );
}
