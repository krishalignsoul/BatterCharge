import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BlogMeta } from "@/components/BlogCard/BlogMeta";
import { Button } from "@/components/Button/Button";
import { LANDING_ROUTES } from "@/constants/routes";
import { BLOG_LIST_DATA as data } from "@/content/LandingPanel/Blog/blogList";
import type { BlogPostPreview } from "@/lib/blog.types";

export function FeaturedPostSection({ post }: { post: BlogPostPreview }) {
  return (
    <section aria-labelledby="featured-title" className="mx-auto max-w-7xl px-4 pb-16 sm:px-8 lg:pb-24">
      <article className="grid overflow-hidden rounded-panel border border-line bg-surface shadow-panel lg:grid-cols-[3fr_2fr]">
        <div className="relative aspect-[3/2] bg-mint sm:aspect-video lg:aspect-auto lg:min-h-[30rem]">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            sizes="(min-width: 1280px) 730px, (min-width: 1024px) 60vw, 100vw"
            className={`object-cover ${post.imagePosition ?? ""}`}
            preload
          />
        </div>
        <div className="flex flex-col items-start justify-center p-6 sm:p-10 lg:p-12">
          <p className="flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-brand-ink uppercase">
            {data.featured} <span className="h-px w-12 bg-brand" />
          </p>
          <h2 id="featured-title" className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {post.title}
          </h2>
          <p className="mt-4 leading-relaxed text-body sm:text-lg">{post.summary}</p>
          <BlogMeta post={post} className="mt-5" />
          <Button href={`${LANDING_ROUTES.blog}/${post.slug}`} aria-describedby="featured-title" className="mt-8">
            {data.readFeatured} <ArrowRight size={17} aria-hidden />
          </Button>
        </div>
      </article>
    </section>
  );
}
