import Link from "next/link";
import { QrCode } from "lucide-react";
import { RevealOnScroll } from "@/components/common";
import { DOWNLOAD_CTA_DATA, HERO_DATA } from "@/constants";

export function DownloadCTA() {
  return (
    <section
      id="download"
      className="relative border-t border-[#101F2B]/10 bg-transparent py-20 sm:py-24"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-10 rounded-3xl border border-[#101F2B]/12 bg-[#DCE7E3]/45 px-6 py-12 sm:px-12 lg:flex-row">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-[-0.025em] text-[#101F2B] sm:text-5xl">
              {DOWNLOAD_CTA_DATA.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#263D47]/80 sm:text-base">
              {DOWNLOAD_CTA_DATA.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
              <Link
                href="#cta"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#101F2B] px-6 py-3 text-left text-[#F7F9F5] shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#263D47]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5 text-[#77B028]"
                  aria-hidden="true"
                >
                  <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                </svg>
                <span className="leading-tight">
                  <span className="block text-[9px] text-[#DCE7E3]/80">
                    Download on the
                  </span>
                  <span className="block text-xs font-semibold">
                    {HERO_DATA.appStoreLabel}
                  </span>
                </span>
              </Link>

              <Link
                href="#cta"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#77B028] px-6 py-3 text-left text-[#F7F9F5] shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#689c22]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 text-[#F7F9F5]"
                  aria-hidden="true"
                >
                  <path d="M3.61 1.814L13.793 12 3.61 22.186a1.5 1.5 0 0 1-.61-1.21V3.024c0-.49.234-.94.61-1.21zm11.244 11.246l2.637 2.637-9.652 5.475 7.015-8.112zm3.79-1.727l2.587 1.467c.64.363.64 1.285 0 1.648l-2.587 1.467-2.87-2.87 2.87-2.712zm-3.79-1.02l-7.015-8.112 9.652 5.475-2.637 2.637z" />
                </svg>
                <span className="leading-tight">
                  <span className="block text-[9px] uppercase text-[#F7F9F5]/85">
                    GET IT ON
                  </span>
                  <span className="block text-xs font-semibold">
                    {HERO_DATA.playStoreLabel}
                  </span>
                </span>
              </Link>
            </div>
          </div>

          {/* Desktop QR Code Box */}
          <div className="hidden items-center gap-4 rounded-2xl border border-[#101F2B]/12 bg-white p-5 shadow-sm sm:flex">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#F7F9F5] text-[#101F2B]">
              <QrCode className="h-14 w-14" strokeWidth={1.5} />
            </div>
            <div className="max-w-[165px]">
              <p className="text-sm font-bold text-[#101F2B]">
                {DOWNLOAD_CTA_DATA.qrTitle}
              </p>
              <p className="mt-1 text-xs leading-snug text-[#263D47]/75">
                {DOWNLOAD_CTA_DATA.qrSubtitle}
              </p>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
