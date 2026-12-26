"use client";

import { useState } from "react";
import BlogCard from "@/components/BlogCard/BlogCard";
import Container from "@/components/Container/Container";
import TimelineContent from "@/components/TimelineContent/TimelineContent";
import { BLOG_LIST_DATA as data } from "@/content/LandingPanel/Blog/blogList";
import type { BlogCategory, BlogPostPreview } from "@/lib/blog.types";

const filters = [data.all, ...data.categories] as const;

export default function BlogListSection({ posts }: { posts: BlogPostPreview[] }) {
  const [filter, setFilter] = useState<BlogCategory | typeof data.all>(data.all);

  // The featured article sits above the full list, so it only joins its own category.
  const visiblePosts =
    filter === data.all ? posts.slice(1) : posts.filter((post) => post.category === filter);

  return (
    <section aria-labelledby="articles-title" className="border-t border-line py-16 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="articles-title" className="text-h1 sm:max-lg:text-h2 font-bold tracking-tight">
            {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
          </h2>
          <div role="group" aria-label={data.filterLabel} className="flex flex-wrap gap-2">
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-foreground/20 px-4 text-copy font-semibold text-foreground transition-colors hover:border-brand hover:text-brand-ink aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <p role="status" className="sr-only">
          {data.showing} {visiblePosts.length} {visiblePosts.length === 1 ? data.article : data.articles}
        </p>
        <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {visiblePosts.map((post, index) => (
            <TimelineContent key={post.slug} as="li" animationNum={index % 3} className="min-w-0 motion-reduce:transition-none">
              <BlogCard post={post} />
            </TimelineContent>
          ))}
        </ul>
      </Container>
    </section>
  );
}
