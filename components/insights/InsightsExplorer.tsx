"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  insightCategories,
  type InsightArticle,
  type InsightCategory,
} from "@/data/insights";

export function InsightsExplorer({
  articles,
}: {
  articles: InsightArticle[];
}) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    InsightCategory | "All"
  >("All");

  const featured = useMemo(
    () => articles.filter((article) => article.featured),
    [articles]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.keywords.some((kw) => kw.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [articles, query, selectedCategory]);

  return (
    <div className="space-y-14">
      {/* Featured Articles */}
      {featured.length > 0 && selectedCategory === "All" && !query.trim() ? (
        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
            Featured Guides
          </h2>
          <div className="mt-5 grid gap-8 md:grid-cols-2">
            {featured.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-[4px] border border-line bg-card p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-[6px] border border-ink/[0.08] bg-card px-2.5 py-1 font-medium text-forest">
                      {article.category}
                    </span>
                    <span className="text-ink-subtle">
                      {article.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="hover:text-forest"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-body">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs text-ink-subtle">
                  <span>{article.publishedAt}</span>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="font-medium text-ink hover:text-forest"
                  >
                    Read article &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {/* Search and Category Filter */}
      <div className="border-y border-line py-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="w-full md:max-w-xs">
            <label htmlFor="insights-search" className="sr-only">
              Search articles
            </label>
            <input
              id="insights-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-[4px] border border-line bg-white px-3.5 py-2 text-sm text-ink placeholder:text-muted focus:border-forest focus:outline-none"
            />
          </div>

          <div
            role="group"
            aria-label="Filter by category"
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={`rounded-[3px] px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === "All"
                  ? "bg-ink text-white"
                  : "text-body hover:bg-card hover:text-ink"
              }`}
            >
              All
            </button>
            {insightCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-[3px] px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? "bg-ink text-white"
                    : "text-body hover:bg-card hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Article List */}
      {filtered.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-base font-medium text-ink">
            No articles matched your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-3 text-sm font-medium text-forest hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
          <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="group relative flex flex-col justify-between border-t border-line pt-5 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-[-1px] h-[1px] w-full origin-left scale-x-0 bg-forest transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold uppercase tracking-[0.14em] text-forest">
                    {article.category}
                  </span>
                  <span className="text-muted">{article.readingTime}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="transition-colors group-hover:text-forest"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-muted">
                <span>{article.publishedAt}</span>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1 font-medium text-ink transition-colors group-hover:text-forest"
                >
                  <span>Read</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
