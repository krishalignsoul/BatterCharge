import { Lightbulb } from "lucide-react";
import { BLOG_ARTICLE_DATA as data } from "@/content/LandingPanel/Blog/blogArticle";
import type { BlogBlock, BlogPost } from "@/lib/blog.types";

function ArticleBlock({ block }: { block: BlogBlock }) {
  switch (block.kind) {
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List className={`space-y-3 pl-6 marker:text-brand-ink ${block.ordered ? "list-decimal marker:font-bold" : "list-disc"}`}>
          {block.items.map((item) => (
            <li key={item} className="pl-1.5">
              {item}
            </li>
          ))}
        </List>
      );
    }
    case "note":
      return (
        <p className="flex gap-4 rounded-detail bg-mint p-5 text-base text-foreground sm:p-6">
          <Lightbulb size={22} aria-hidden className="mt-0.5 shrink-0 text-brand-ink" />
          <span>{block.text}</span>
        </p>
      );
    case "table":
      return (
        <div
          role="region"
          aria-label={block.caption}
          tabIndex={0}
          className="overflow-x-auto rounded-detail border border-line bg-surface shadow-panel"
        >
          <table className="w-full border-collapse text-left text-sm sm:text-base">
            <caption className="sr-only">{block.caption}</caption>
            <thead className="bg-foreground text-background">
              <tr>
                {block.columns.map((column) =>
                  column ? (
                    <th key={column} scope="col" className="px-3 py-3 font-semibold sm:px-5">
                      {column}
                    </th>
                  ) : (
                    <td key="corner" />
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([first, ...cells]) => (
                <tr key={first} className="border-t border-line align-top">
                  <th scope="row" className="px-3 py-3.5 font-semibold text-foreground sm:px-5">
                    {first}
                  </th>
                  {cells.map((cell) => (
                    <td key={cell} className="px-3 py-3.5 sm:px-5">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return <p>{block.text}</p>;
  }
}

export function ArticleBodySection({ intro, sections }: Pick<BlogPost, "intro" | "sections">) {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[16rem_minmax(0,44rem)] lg:gap-16 lg:py-20 xl:gap-24">
      <nav aria-labelledby="contents-title" className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
        <p id="contents-title" className="text-xs font-bold tracking-[0.18em] text-brand-ink uppercase">
          {data.contents}
        </p>
        <ol className="mt-4 border-l border-line">
          {sections.map(({ id, title }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="-ml-px block border-l-2 border-transparent py-2 pl-4 text-sm font-medium text-body transition-colors hover:border-brand hover:text-brand-ink"
              >
                {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mx-auto w-full min-w-0 max-w-[44rem] leading-relaxed text-body sm:text-lg sm:leading-relaxed">
        <div className="space-y-5 text-lg leading-relaxed text-foreground sm:text-xl sm:leading-relaxed">
          {intro.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        {sections.map(({ id, title, blocks }) => (
          <section key={id} aria-labelledby={id} className="mt-12 lg:mt-14">
            <h2 id={id} className="scroll-mt-24 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h2>
            <div className="mt-5 space-y-5">
              {blocks.map((block, index) => (
                <ArticleBlock key={index} block={block} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
