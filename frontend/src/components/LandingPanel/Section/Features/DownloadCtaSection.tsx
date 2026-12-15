import Link from "next/link";
import { LANDING_ROUTES } from "@/constants/routes";
import { ArrowRight } from "lucide-react";
import { FEATURES_DOWNLOAD_DATA as data } from "@/constants";

export function DownloadCtaSection() {
  return (
    <section className="px-5 py-16 text-center sm:py-24">
      <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">{data.title}</h2>
      <Link href={LANDING_ROUTES.DOWNLOAD} className="mt-7 inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background hover:bg-body">
        {data.button} <ArrowRight size={17} aria-hidden />
      </Link>
    </section>
  );
}
