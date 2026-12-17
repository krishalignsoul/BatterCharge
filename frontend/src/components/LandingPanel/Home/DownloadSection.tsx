import "server-only";
import { BRAND } from "@/constants/common";
import { HOME_DOWNLOAD_DATA as data } from "@/constants/LandingPanel";

const DOWNLOAD_STORES = [
  { name: "App Store", url: process.env.APP_STORE_URL?.trim(), search: "https://apps.apple.com/in/search?term=BatterCharge" },
  { name: "Google Play", url: process.env.GOOGLE_PLAY_URL?.trim(), search: "https://play.google.com/store/search?q=BatterCharge&c=apps" },
];

export function DownloadSection() {
  return (
    <section id="download" className="scroll-mt-16 border-t border-line px-4 py-16 text-center sm:py-20">
      <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
        {data.titleLead} <span className="text-brand-heading">{BRAND.name}</span>
      </h2>
      <p className="mt-4 text-body">{data.description}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {DOWNLOAD_STORES.map(({ name, url, search }) => (
          <a
            key={name}
            href={url || search}
            className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:bg-body"
          >
            {url && url !== search ? data.open : data.search} {name}
          </a>
        ))}
      </div>
    </section>
  );
}
