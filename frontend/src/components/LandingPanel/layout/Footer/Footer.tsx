import Image from "next/image";
import Link from "next/link";
import { BRAND, FOOTER_DATA } from "@/constants";

export function Footer() {
  return (
    <footer
      id="cta"
      className="relative z-10 overflow-hidden border-t border-[#101F2B]/10 bg-transparent pt-16 text-[#101F2B]"
    >
      {/* Oversized Subtle Watermark Behind Bottom Area */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-2 z-0 flex select-none justify-center px-4 opacity-[0.06] sm:px-8"
      >
        <Image
          src="/images/battercharge-footer-wordmark.jpg"
          alt=""
          width={1400}
          height={220}
          className="h-auto w-full max-w-7xl object-contain mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-12 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="max-w-sm text-2xl font-semibold tracking-tight text-[#101F2B] sm:text-3xl">
              {FOOTER_DATA.ctaHeading}
            </h2>
            <p className="mt-3 text-xs text-[#263D47]/80">
              {FOOTER_DATA.ctaSubtext}
            </p>

            <form className="mt-6 flex max-w-md items-center rounded-full bg-[#DCE7E3]/70 p-1.5 pl-5">
              <input
                type="email"
                placeholder={FOOTER_DATA.inputPlaceholder}
                aria-label={FOOTER_DATA.inputPlaceholder}
                className="w-full bg-transparent text-sm text-[#101F2B] placeholder:text-[#263D47]/70 focus:outline-none"
              />
              <button
                type="button"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#101F2B] py-2 pl-4 pr-2 text-xs font-semibold text-[#F7F9F5] transition-colors hover:bg-[#263D47]"
              >
                <span>{FOOTER_DATA.ctaButton}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F7F9F5] text-[#101F2B]">
                  →
                </span>
              </button>
            </form>

            <div className="mt-8 flex items-center gap-2">
              {["in", "X", "IG"].map((social) => (
                <span
                  key={social}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#77B028] text-[11px] font-bold text-[#F7F9F5]"
                >
                  {social}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8 lg:col-span-7">
            {FOOTER_DATA.columns.map((column) => (
              <div key={column.title}>
                <p className="text-[11px] font-semibold tracking-wider text-[#263D47]/65">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs font-medium text-[#263D47] transition-colors hover:text-[#77B028]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#101F2B]/10 py-6 text-[11px] font-medium text-[#263D47]/70">
          <p>{BRAND.copyright}</p>

          <div className="flex items-center gap-6">
            <Link href="#cta" className="transition-colors hover:text-[#101F2B]">
              Privacy Policy
            </Link>
            <Link href="#cta" className="transition-colors hover:text-[#101F2B]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
