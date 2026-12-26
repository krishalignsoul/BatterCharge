import Image from "next/image";
import { ArrowRight } from "lucide-react";
import BlogMeta from "@/components/BlogCard/BlogMeta";
import Button from "@/components/Button/Button";
import Card from "@/components/Card/Card";
import Container from "@/components/Container/Container";
import { LANDING_ROUTES } from "@/constants/routes";
import { BLOG_LIST_DATA as data } from "@/content/LandingPanel/Blog/blogList";
import type { BlogPostPreview } from "@/lib/blog.types";

export default function FeaturedPostSection({ post }: { post: BlogPostPreview }) {
  return (
    <Container as="section" aria-labelledby="featured-title" className="pb-16 lg:pb-24">
      <Card as="article" className="grid overflow-hidden lg:grid-cols-[3fr_2fr]">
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
          <p className="flex items-center gap-3 text-caption font-bold tracking-[0.18em] text-brand-ink uppercase">
            {data.featured} <span className="h-px w-12 bg-brand" />
          </p>
          <h2 id="featured-title" className="mt-5 text-h2 font-bold tracking-tight text-balance">
            {post.title}
          </h2>
          <p className="mt-4 leading-relaxed text-body text-description">{post.summary}</p>
          <BlogMeta post={post} className="mt-5" />
          <Button href={`${LANDING_ROUTES.blog}/${post.slug}`} aria-describedby="featured-title" className="mt-8">
            {data.readFeatured} <ArrowRight size={17} aria-hidden />
          </Button>
        </div>
      </Card>
    </Container>
  );
}
