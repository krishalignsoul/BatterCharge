import Image from "next/image";
import Link from "next/link";
import BlogMeta from "@/components/BlogCard/BlogMeta";
import Card from "@/components/Card/Card";
import { LANDING_ROUTES } from "@/constants/routes";
import type { BlogPostPreview } from "@/lib/blog.types";
import { cn } from "@/lib/utils";

export interface BlogCardProps {
  post: BlogPostPreview;
}

/** Blog post preview card. The whole card links to the article. */
export function BlogCard({ post }: BlogCardProps) {
  return (
    <Card as="article" className="group relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[3/2] overflow-hidden bg-mint">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={cn(
            "object-cover transition-transform duration-700 motion-safe:group-hover:scale-105",
            post.imagePosition
          )}
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-caption font-bold tracking-[0.12em] text-brand-ink uppercase">{post.category}</p>
        <h3 className="mt-3 text-h5 font-bold leading-snug tracking-tight text-balance transition-colors group-hover:text-brand-ink">
          {/* The link covers the whole card. */}
          <Link
            href={`${LANDING_ROUTES.blog}/${post.slug}`}
            className="after:absolute after:inset-0 after:rounded-panel focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-brand-ink"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 mb-6 text-copy leading-relaxed text-body">{post.summary}</p>
        <BlogMeta post={post} className="mt-auto border-t border-line pt-4" />
      </div>
    </Card>
  );
}

export default BlogCard;
