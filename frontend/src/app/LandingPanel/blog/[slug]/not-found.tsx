import type { Metadata } from "next";
import NotFound from "@/components/NotFound/NotFound";
import { LANDING_ROUTES } from "@/constants/routes";
import { BLOG_NOT_FOUND_DATA as data } from "@/content/LandingPanel/Blog/blogArticle";

export const metadata: Metadata = { title: data.metaTitle };

export default function ArticleNotFound() {
  return (
    <NotFound
      titleLead={data.titleLead}
      titleAccent={data.titleAccent}
      text={data.text}
      button={data.button}
      href={LANDING_ROUTES.blog}
    />
  );
}
