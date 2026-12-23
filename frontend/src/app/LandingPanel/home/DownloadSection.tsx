import "server-only";
import Link from "next/link";
import { CalendarClock, Headphones, History, Percent, Route, TrendingUp, Wallet, Zap } from "lucide-react";
import { LANDING_ROUTES } from "@/constants/routes";
import { APP_FEATURES_DATA, DOWNLOAD_CTA_DATA, PASS_BANNER_DATA } from "@/content/LandingPanel/Home/archived";
import { siteConfig } from "@/config/landingpanel/site.config";
import { download } from "@/content/LandingPanel/Home/download";

const icons = {
  zap: Zap,
  calendar: CalendarClock,
  route: Route,
  history: History,
  wallet: Wallet,
  activity: TrendingUp,
  tag: Percent,
  headphones: Headphones,
};

export function DownloadSection() {
  return (
    <section id="download" className="scroll-mt-16 border-t border-line px-4 py-16 text-center sm:py-20">
      <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
        {download.titleLead} <span className="text-brand-heading">{siteConfig.name}</span>
      </h2>
      <p className="mt-4 text-body">{download.description}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {download.stores.map(({ name, url, search }) => (
          <a
            key={name}
            href={url || search}
            className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:bg-body"
          >
            {url && url !== search ? download.open : download.search} {name}
          </a>
        ))}
      </div>
      {/* <div className="mx-auto mt-8 max-w-2xl divide-y divide-line text-left">
        <details className="py-4">
          <summary className="cursor-pointer font-semibold">{APP_FEATURES_DATA.title}</summary>
          <p className="mt-3 text-sm text-body">{APP_FEATURES_DATA.subtitle}</p>
          <ul className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {[...APP_FEATURES_DATA.leftFeatures, ...APP_FEATURES_DATA.rightFeatures].map(({ icon, label }) => {
              const Icon = icons[icon];
              return (
                <li key={label} className="flex items-center gap-2">
                  <Icon size={16} className="text-brand-ink" aria-hidden />
                  {label}
                </li>
              );
            })}
          </ul>
        </details>
        <details id="pass" className="scroll-mt-20 py-4">
          <summary className="cursor-pointer font-semibold">{PASS_BANNER_DATA.badge}</summary>
          <h3 className="mt-3 font-semibold">{PASS_BANNER_DATA.title}</h3>
          <p className="mt-2 text-sm text-body">{PASS_BANNER_DATA.description}</p>
          <div className="mt-4 flex gap-5 text-sm font-semibold text-brand-ink">
            <Link href={LANDING_ROUTES.contact}>{PASS_BANNER_DATA.primaryCta}</Link>
            <Link href={LANDING_ROUTES.partner}>{PASS_BANNER_DATA.secondaryCta}</Link>
          </div>
        </details>
        <details className="py-4">
          <summary className="cursor-pointer font-semibold">{DOWNLOAD_CTA_DATA.title}</summary>
          <p className="mt-3 text-sm text-body">{DOWNLOAD_CTA_DATA.subtitle}</p>
        </details>
      </div> */}
    </section>
  );
}
