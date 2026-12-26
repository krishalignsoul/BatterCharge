import { BLOG_LIST_DATA as data } from "@/content/LandingPanel/Blog/blogList";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { BlogPostPreview } from "@/lib/blog.types";

interface BlogMetaProps {
  post: Pick<BlogPostPreview, "date" | "readingMinutes">;
  className?: string;
}

export function BlogMeta({ post, className }: BlogMetaProps) {
  return (
    <p className={cn("flex items-center gap-2.5 text-xs font-medium text-muted", className)}>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden className="size-1 rounded-full bg-brand" />
      <span>
        {post.readingMinutes} {data.minuteRead}
      </span>
    </p>
  );
}
