import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/Button/Button";
import { LANDING_ROUTES } from "@/constants/routes";
import { BLOG_NOT_FOUND_DATA as data } from "@/content/LandingPanel/Blog/blogArticle";

export const metadata: Metadata = { title: data.metaTitle };

export default function ArticleNotFound() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-24 text-center sm:px-8 lg:py-40">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-balance leading-relaxed text-body sm:text-lg">{data.text}</p>
      <Button href={LANDING_ROUTES.blog} className="mt-8">
        {data.button} <ArrowRight size={17} aria-hidden />
      </Button>
    </section>
  );
}
