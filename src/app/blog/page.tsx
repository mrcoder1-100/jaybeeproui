"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  BlogArticle,
  BlogCategory,
} from "@/data/blogArticles";

export default function BlogPage() {
  const [isDark, setIsDark] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<BlogCategory>("All");
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BLOG_ARTICLES.filter((a) => {
      const catMatch = category === "All" || a.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    });
  }, [search, category]);

  const cardSurface = isDark
    ? "bg-[#13222e]/85 border-white/15 text-[#edf3f7]"
    : "bg-white/80 border-white/75 text-[#12202b]";

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden px-4 sm:px-6 py-6 sm:py-8 transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <div className="relative z-30 mx-auto max-w-6xl mb-12">
        <AppNavbar
          isDark={isDark}
          onToggleTheme={() => {
            const next = !isDark;
            setIsDark(next);
            applyTheme(next);
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl space-y-10 pb-16">
        {/* Hero */}
        <div className="max-w-3xl">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] mb-4 ${
              isDark
                ? "border-[#7fb8db]/35 bg-[#5c92b3]/15 text-[#7fb8db]"
                : "border-[#477894]/30 bg-white/70 text-[#35637d]"
            }`}
          >
            Blog
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight">
            Legal Insights &amp; Practice Tips
          </h1>
          <p className="mt-3 text-sm sm:text-base opacity-75">
            Expert articles on Indian law, practice management, and AI in legal
            work.
          </p>
        </div>

        {/* Search & Category Filters */}
        <div className="space-y-4">
          <div className="relative max-w-md">
            <MagnifyingGlassIcon className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles…"
              className={`w-full rounded-2xl border pl-10 pr-4 py-2.5 text-xs sm:text-sm outline-none backdrop-blur-xl transition-colors ${
                isDark
                  ? "border-white/15 bg-[#13222e]/85 text-[#edf3f7] placeholder:text-white/40 focus:border-[#7fb8db]"
                  : "border-white/75 bg-white/85 text-[#12202b] placeholder:text-[#12202b]/45 focus:border-[#477894]"
              }`}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? isDark
                        ? "bg-[#5c92b3] text-white"
                        : "bg-[#477894] text-white"
                      : isDark
                        ? "border border-white/15 bg-[#13222e]/70 text-white/75 hover:text-white"
                        : "border border-white/75 bg-white/70 text-[#12202b]/75 hover:text-[#12202b]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles Grid */}
        {filtered.length === 0 ? (
          <div
            className={`rounded-3xl border p-10 text-center text-sm opacity-70 backdrop-blur-xl ${cardSurface}`}
          >
            No articles matched &ldquo;{search}&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <article
                key={article.id}
                className={`group rounded-3xl border overflow-hidden flex flex-col justify-between backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${cardSurface}`}
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden border-b border-current/10">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span
                      className={`absolute top-3 left-3 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-md ${
                        isDark
                          ? "border-white/15 bg-black/60 text-white/90"
                          : "border-white/75 bg-white/90 text-[#12202b]"
                      }`}
                    >
                      {article.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <h2 className="text-sm sm:text-base font-semibold leading-snug tracking-tight line-clamp-2">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-xs leading-relaxed opacity-70 line-clamp-4">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-current/10 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold truncate">
                      {article.author}
                    </p>
                    <p className="text-[10px] opacity-55">{article.date}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer transition-colors ${
                      isDark
                        ? "bg-[#5c92b3] hover:bg-[#4b7d9c]"
                        : "bg-[#477894] hover:bg-[#38627a]"
                    }`}
                  >
                    <span>Read</span>
                    <ArrowRightIcon className="h-3 w-3" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Footer */}
        <footer className="pt-8 border-t border-current/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs opacity-70">
          <span>&copy; 2026 AdvocatePro. All rights reserved.</span>
          <Link
            href="/#home-section"
            className="inline-flex items-center gap-1.5 font-medium hover:opacity-100"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>Back to home</span>
          </Link>
        </footer>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          onClick={() => setActiveArticle(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-md p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border shadow-2xl ${
              isDark
                ? "bg-[#13222e] border-white/15 text-[#edf3f7]"
                : "bg-white border-white text-[#12202b]"
            }`}
          >
            <div className="relative h-52 sm:h-60 w-full overflow-hidden">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
              >
                <XMarkIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-65">
                <span>{activeArticle.category}</span>
                <span>&middot;</span>
                <span>{activeArticle.date}</span>
              </div>

              <h2 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
                {activeArticle.title}
              </h2>

              <p className="text-xs font-medium opacity-70">
                By {activeArticle.author}
              </p>

              <div className="pt-4 border-t border-current/10 text-sm leading-relaxed opacity-90 whitespace-pre-line">
                {activeArticle.summary}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
