import BlogCard from "@/components/BlogCard/BlogCard";
import Container from "@/components/Container/Container";
import { BLOG_ARTICLE_DATA as data } from "@/content/LandingPanel/Blog/blogArticle";
import type { BlogPostPreview } from "@/lib/blog.types";

export default function RelatedPostsSection({ posts }: { posts: BlogPostPreview[] }) {
  return (
    <section aria-labelledby="related-title" className="border-t border-line py-16 lg:py-24">
      <Container>
        <h2 id="related-title" className="text-h2 font-bold tracking-tight">
          {data.relatedLead} <span className="text-brand-heading">{data.relatedAccent}</span>
        </h2>
        <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {posts.map((post) => (
            <li key={post.slug} className="min-w-0 sm:max-lg:last:hidden">
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
