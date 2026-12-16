import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common";
import { LANDING_ROUTES } from "@/constants/LandingPanel/routes";
import { FEATURES_DOWNLOAD_DATA as data } from "@/constants/LandingPanel";

export function DownloadCtaSection() {
  return (
    <section className="px-5 py-16 text-center sm:py-24">
      <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">{data.title}</h2>
      <Button href={LANDING_ROUTES.DOWNLOAD} className="mt-7">
        {data.button} <ArrowRight size={16} aria-hidden />
      </Button>
    </section>
  );
}
