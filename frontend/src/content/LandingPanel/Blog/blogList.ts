import type { BlogCategory } from "@/lib/blog.types";

export const BLOG_LIST_DATA = {
  featured: "Featured article",
  readFeatured: "Read the article",
  titleLead: "All",
  titleAccent: "articles",
  filterLabel: "Choose a type of article",
  all: "All",
  categories: ["Charging basics", "On the road", "For station owners"] satisfies BlogCategory[],
  showing: "Showing",
  article: "article",
  articles: "articles",
  minuteRead: "min read",
} as const;
