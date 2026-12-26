import type { BlogCategory } from "@/lib/blog.types";

export const BLOG_LIST_DATA = {
  featured: "Featured article",
  readFeatured: "Read the article",
  titleLead: "All",
  titleAccent: "articles",
  filterLabel: "Filter articles by category",
  all: "All",
  categories: ["Charging basics", "On the road", "For station hosts"] satisfies BlogCategory[],
  showing: "Showing",
  article: "article",
  articles: "articles",
  minuteRead: "min read",
} as const;
