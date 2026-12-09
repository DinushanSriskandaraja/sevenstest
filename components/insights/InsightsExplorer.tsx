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
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#737373]">
            Featured Guides
          </h2>
          <div className="mt-5 grid gap-8 md:grid-cols-2">
            {featured.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-[4px] border border-[#e8e8e8] bg-[#fafafa] p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-[#eef2ff] px-3 py-1 font-semibold uppercase tracking-[0.12em] text-[#4361ee]">
                      {article.category}
                    </span>
                    <span className="text-[#7c899d]">
                      {article.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#0b1221] sm:text-2xl">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="hover:text-[#4361ee]"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#526075]">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#edf1f7] pt-4 text-xs text-[#7c899d]">
                  <span>{article.publishedAt}</span>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="font-semibold text-[#0b1221] hover:text-[#4361ee]"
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
      <div className="border-y border-[#e8e8e8] py-5">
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
              className="w-full rounded-[4px] border border-[#e8e8e8] bg-white px-3.5 py-2 text-sm text-[#161616] placeholder:text-[#737373] focus:border-[#ed4716] focus:outline-none"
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
                  ? "bg-[#161616] text-white"
                  : "text-[#525252] hover:bg-[#fafafa] hover:text-[#161616]"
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
                    ? "bg-[#161616] text-white"
                    : "text-[#525252] hover:bg-[#fafafa] hover:text-[#161616]"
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
          <p className="text-base font-medium text-[#161616]">
            No articles matched your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-3 text-sm font-medium text-[#ed4716] hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
          <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="group relative flex flex-col justify-between border-t border-[#e8e8e8] pt-5 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-[-1px] h-[1px] w-full origin-left scale-x-0 bg-[#ed4716] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold uppercase tracking-[0.14em] text-[#ed4716]">
                    {article.category}
                  </span>
                  <span className="text-[#737373]">{article.readingTime}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#161616]">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="transition-colors group-hover:text-[#ed4716]"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-[#737373]">
                <span>{article.publishedAt}</span>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1 font-medium text-[#161616] transition-colors group-hover:text-[#ed4716]"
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
