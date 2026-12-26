import Image from "next/image";
import Link from "next/link";
import { LANDING_ROUTES } from "@/constants/routes";
import { BlogMeta } from "./BlogMeta";
import type { BlogPostPreview } from "@/lib/blog.types";

export function BlogCard({ post }: { post: BlogPostPreview }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-panel border border-line bg-surface shadow-panel">
      <div className="relative aspect-[3/2] overflow-hidden bg-mint">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={`object-cover transition-transform duration-700 motion-safe:group-hover:scale-105 ${post.imagePosition ?? ""}`}
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-bold tracking-[0.12em] text-brand-ink uppercase">{post.category}</p>
        <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-balance transition-colors group-hover:text-brand-ink">
          {/* The link covers the whole card. */}
          <Link
            href={`${LANDING_ROUTES.blog}/${post.slug}`}
            className="after:absolute after:inset-0 after:rounded-panel focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-brand-ink"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 mb-6 text-sm leading-relaxed text-body">{post.summary}</p>
        <BlogMeta post={post} className="mt-auto border-t border-line pt-4" />
      </div>
    </article>
  );
}
