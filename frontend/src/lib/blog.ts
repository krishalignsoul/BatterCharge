import { BLOG_POSTS } from "@/content/LandingPanel/Blog/posts";
import type { BlogBlock, BlogPost, BlogPostPreview } from "@/lib/blog.types";

const WORDS_PER_MINUTE = 200;

function blockText(block: BlogBlock) {
  switch (block.kind) {
    case "list":
      return block.items.join(" ");
    case "table":
      return [block.columns, ...block.rows].flat().join(" ");
    default:
      return block.text;
  }
}

function getReadingMinutes({ intro, sections }: BlogPost) {
  const text = [
    ...intro,
    ...sections.flatMap((section) => [section.title, ...section.blocks.map(blockText)]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / WORDS_PER_MINUTE));
}

/** Leaves the article body out, so cards don’t send it to the browser. */
export function getPostPreview(post: BlogPost): BlogPostPreview {
  const { slug, category, title, summary, date, image, imageAlt, imagePosition } = post;
  return {
    slug,
    category,
    title,
    summary,
    date,
    image,
    imageAlt,
    imagePosition,
    readingMinutes: getReadingMinutes(post),
  };
}

export function getPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

/** Articles in the same category come first, then the newest of the rest. */
export function getRelatedPosts({ slug, category }: BlogPost, count = 3) {
  const others = BLOG_POSTS.filter((post) => post.slug !== slug);
  return [
    ...others.filter((post) => post.category === category),
    ...others.filter((post) => post.category !== category),
  ].slice(0, count);
}
