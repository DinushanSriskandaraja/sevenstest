import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  absoluteUrl,
  articleSchema,
  breadcrumbSchema,
  buildMetadata,
} from "@/lib/seo";
import { insightArticles, getInsightBySlug } from "@/data/insights";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ShareButtons } from "@/components/insights/ShareButtons";
import { CtaBanner } from "@/components/sections/CtaBanner";

export function generateStaticParams() {
  return insightArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};

  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    keywords: article.keywords,
    type: "article",
    publishedTime: article.publishedAt,
    authors: [article.author.name],
  });
}

async function InsightArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = insightArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  const path = `/insights/${article.slug}`;

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: article.title,
            description: article.excerpt,
            path,
            datePublished: article.publishedAt,
            authorName: article.author.name,
            section: article.category,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: article.title, path },
          ]),
        ]}
      />

      <article>
        <header className="border-b border-line bg-page py-16 text-ink sm:py-20">
          <Container>
            <Breadcrumbs
              items={[
                { label: "Insights", href: "/insights" },
                { label: article.category },
              ]}
            />
            <div className="max-w-3xl">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
                {article.category} &middot; {article.readingTime}
              </p>
              <h1 className="text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                {article.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-body sm:text-lg">
                {article.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted">
                <span>
                  By <strong className="font-medium text-ink">{article.author.name}</strong>{" "}
                  ({article.author.role})
                </span>
                <span aria-hidden="true">&middot;</span>
                <time dateTime={article.publishedAt}>
                  Published {article.publishedAt}
                </time>
              </div>
            </div>
          </Container>
        </header>

        <Section tone="white">
          <Container>
            <div className="mx-auto max-w-3xl space-y-10">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold text-ink">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-body">
                    {section.paragraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                  {section.bullets ? (
                    <ul className="mt-4 space-y-2.5 pl-1">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-base text-ink"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}

              <div className="border-t border-line pt-6">
                <ShareButtons url={absoluteUrl(path)} title={article.title} />
              </div>
            </div>
          </Container>
        </Section>
      </article>

      {related.length > 0 ? (
        <Section tone="subtle">
          <Container>
            <h2 className="text-2xl font-bold text-ink">
              Related Articles
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {related.map((item) => (
                <article
                  key={item.slug}
                  className="rounded-lg border border-line bg-white p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-forest">
                    {item.category}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-ink">
                    <Link
                      href={`/insights/${item.slug}`}
                      className="hover:text-forest"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-body">{item.excerpt}</p>
                </article>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <CtaBanner
        title="Have Questions About Applying This to Your Business?"
        description="Speak directly with our team about your website, e-commerce store, or custom software requirements."
        trackingSource={`insight_article_${article.slug}`}
      />
    </>
  );
}

export default function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-page" />}>
      <InsightArticleContent params={params} />
    </Suspense>
  );
}
