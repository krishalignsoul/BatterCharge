import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/content/LandingPanel/Blog/posts";
import { getPost, getPostPreview, getRelatedPosts } from "@/lib/blog";
import { ArticleHeaderSection } from "./ArticleHeaderSection";
import { ArticleBodySection } from "./ArticleBodySection";
import { ArticleCtaSection } from "./ArticleCtaSection";
import { RelatedPostsSection } from "./RelatedPostsSection";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return { title: post.title, description: post.summary };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <article>
        <ArticleHeaderSection post={getPostPreview(post)} />
        <ArticleBodySection intro={post.intro} sections={post.sections} />
      </article>
      <ArticleCtaSection data={post.cta} />
      <RelatedPostsSection posts={getRelatedPosts(post).map(getPostPreview)} />
    </>
  );
}
