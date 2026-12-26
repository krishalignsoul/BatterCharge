import { ArrowRight } from "lucide-react";
import { Button } from "@/components/Button/Button";
import type { BlogPost } from "@/lib/blog.types";

export function ArticleCtaSection({ data }: { data: BlogPost["cta"] }) {
  return (
    <section className="border-t border-line px-4 py-16 text-center sm:px-8 lg:py-20">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{data.title}</h2>
      <p className="mx-auto mt-4 max-w-xl text-balance leading-relaxed text-body sm:text-lg">{data.text}</p>
      <Button href={data.href} className="mt-8">
        {data.button} <ArrowRight size={17} aria-hidden />
      </Button>
    </section>
  );
}
