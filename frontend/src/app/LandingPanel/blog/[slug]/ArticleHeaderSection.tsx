import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BlogMeta from "@/components/BlogCard/BlogMeta";
import Container from "@/components/Container/Container";
import { LANDING_ROUTES } from "@/constants/routes";
import { BLOG_ARTICLE_DATA as data } from "@/content/LandingPanel/Blog/blogArticle";
import type { BlogPostPreview } from "@/lib/blog.types";

export default function ArticleHeaderSection({ post }: { post: BlogPostPreview }) {
  return (
    <Container as="header" className="pt-6 lg:pt-10">
      <Link
        href={LANDING_ROUTES.blog}
        className="inline-flex min-h-11 items-center gap-2 text-copy font-semibold text-body transition-colors hover:text-brand-ink"
      >
        <ArrowLeft size={17} aria-hidden /> {data.back}
      </Link>
      <div className="mx-auto mt-6 max-w-4xl text-center lg:mt-8">
        <p className="text-caption font-bold tracking-[0.18em] text-brand-ink uppercase">{post.category}</p>
        <h1 className="mt-5 text-h1 sm:max-lg:text-h2 font-bold leading-tight tracking-tight text-balance lg:leading-tight">
          {post.title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-balance leading-relaxed text-body text-description">{post.summary}</p>
        <BlogMeta post={post} className="mt-6 justify-center sm:text-copy" />
      </div>
      <div className="relative mt-10 aspect-[3/2] overflow-hidden rounded-panel bg-mint shadow-panel sm:aspect-video md:mt-14 lg:aspect-[21/9]">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(min-width: 1280px) 1216px, 100vw"
          className={`object-cover ${post.imagePosition ?? ""}`}
          preload
        />
      </div>
    </Container>
  );
}
