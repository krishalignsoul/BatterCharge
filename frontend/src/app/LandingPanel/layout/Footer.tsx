import { footerContent, FOOTER_DATA } from "@/content/LandingPanel/footer";
import { footerNavigationConfig } from "@/config/landingpanel/navigation.config";
import { ASSETS } from "@/constants/assets";
import { LANDING_ROUTES } from "@/constants/routes";
import Link from "next/link";
import { siteConfig } from "@/config/landingpanel/site.config";

export default function Footer() {
  return (
    <footer
      id="cta"
      className="relative z-10 overflow-hidden border-t border-line bg-transparent pt-16 text-foreground"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-12 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="max-w-sm text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {FOOTER_DATA.ctaHeading}
            </h2>
            <p className="mt-3 text-xs text-body/80">
              {FOOTER_DATA.ctaSubtext}
            </p>

            <form className="mt-6 flex max-w-md items-center rounded-full bg-line/70 p-1.5 pl-5">
              <input
                type="email"
                placeholder={FOOTER_DATA.inputPlaceholder}
                aria-label={FOOTER_DATA.inputPlaceholder}
                className="w-full bg-transparent text-sm text-foreground placeholder:text-body/70 focus:outline-none"
              />
              <button
                type="button"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-foreground py-2 pl-4 pr-2 text-xs font-semibold text-background transition-colors hover:bg-body"
              >
                <span>{FOOTER_DATA.ctaButton}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-background text-foreground">
                  →
                </span>
              </button>
            </form>
          </div>

          <div className="grid grid-cols-3 gap-8 lg:col-span-7">
            {footerNavigationConfig.map((column) => (
              <div key={column.title}>
                <p className="text-[11px] font-semibold tracking-wider text-body/65">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs font-medium text-body transition-colors hover:text-brand-ink"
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

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 py-6 text-[11px] font-medium text-body/70">
          <p>{siteConfig.copyright}</p>

          <div className="flex items-center gap-6">
            <Link href={LANDING_ROUTES.cta} className="transition-colors hover:text-foreground">
              {footerContent.privacy}
            </Link>
            <Link href={LANDING_ROUTES.cta} className="transition-colors hover:text-foreground">
              {footerContent.terms}
            </Link>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            {footerContent.socials.map((social) => social.href && (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-foreground"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-8 lg:p-12">
        <svg
          aria-hidden="true"
          viewBox="314 46 1510 204"
          className="pointer-events-none block w-full select-none overflow-hidden opacity-[0.045] brightness-0"
        >
          <image href={ASSETS.images.footerWordmark} width="1833" height="252" />
        </svg>
      </div>
    </footer>
  );
}
