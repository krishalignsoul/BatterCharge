import type { Metadata } from "next";
import { pageMetadata } from "@/content/LandingPanel/Blog/metadata";
import { BLOG_POSTS } from "@/content/LandingPanel/Blog/posts";
import { getPostPreview } from "@/lib/blog";
import { BlogHeroSection } from "./BlogHeroSection";
import { FeaturedPostSection } from "./FeaturedPostSection";
import { BlogListSection } from "./BlogListSection";

export const metadata: Metadata = pageMetadata;

export default function BlogPage() {
  const posts = BLOG_POSTS.map(getPostPreview);
  return (
    <>
      <BlogHeroSection />
      <FeaturedPostSection post={posts[0]} />
      <BlogListSection posts={posts} />
    </>
  );
}
