import React from "react";
import { BLOG_LIST_DATA as data } from "@/content/LandingPanel/Blog/blogList";
import type { BlogPostPreview } from "@/lib/blog.types";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface BlogMetaProps extends React.HTMLAttributes<HTMLParagraphElement> {
  post: Pick<BlogPostPreview, "date" | "readingMinutes">;
}

/** Publish date and reading time of a blog post. */
export function BlogMeta({ post, className, ...props }: BlogMetaProps) {
  return (
    <p className={cn("flex items-center gap-2.5 text-caption font-medium text-muted", className)} {...props}>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden className="size-1 rounded-full bg-brand" />
      <span>
        {post.readingMinutes} {data.minuteRead}
      </span>
    </p>
  );
}

export default BlogMeta;
