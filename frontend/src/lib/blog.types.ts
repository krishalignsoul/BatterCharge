export type BlogCategory = "Charging basics" | "On the road" | "For station owners";

export type BlogBlock =
  | { kind: "text"; text: string }
  | { kind: "list"; items: string[]; ordered?: boolean }
  | { kind: "note"; text: string }
  | { kind: "table"; caption: string; columns: string[]; rows: string[][] };

export interface BlogSection {
  id: string;
  title: string;
  blocks: BlogBlock[];
}

export interface BlogPost {
  slug: string;
  category: BlogCategory;
  title: string;
  summary: string;
  /** ISO date, for example 2026-12-22. */
  date: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  intro: string[];
  sections: BlogSection[];
  cta: { title: string; text: string; button: string; href: string };
}

export type BlogPostPreview = Omit<BlogPost, "intro" | "sections" | "cta"> & {
  readingMinutes: number;
};
