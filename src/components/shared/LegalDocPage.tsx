"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { applyTheme, getSavedIsDark } from "@/lib/theme";

export interface LegalSection {
  title: string;
  body: string;
}

interface LegalDocPageProps {
  eyebrow: string;
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
}

export function LegalDocPage({
  eyebrow,
  title,
  updatedAt,
  intro,
  sections,
}: LegalDocPageProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  const surface = isDark
    ? "border-white/15 bg-[#13222e]/90 text-[#edf3f7]"
    : "border-white/80 bg-white/90 text-[#12202b] shadow-[0_14px_40px_rgba(44,82,108,0.12)]";

  const muted = isDark ? "text-white/75" : "text-[#12202b]/75";

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden px-4 sm:px-6 py-6 sm:py-8 transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <div className="relative z-30 mx-auto max-w-6xl mb-8">
        <AppNavbar
          isDark={isDark}
          onToggleTheme={() => {
            const next = !isDark;
            setIsDark(next);
            applyTheme(next);
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl space-y-6">
        <Link
          href="/"
          className={`inline-flex items-center gap-2 text-xs font-semibold transition-colors ${
            isDark
              ? "text-[#7fb8db] hover:text-white"
              : "text-[#477894] hover:text-[#12202b]"
          }`}
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <article className={`rounded-3xl border p-6 sm:p-10 space-y-6 ${surface}`}>
          <div className="space-y-2 border-b border-current/10 pb-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-60">
              {eyebrow}
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight">
              {title}
            </h1>
            <p className="text-xs opacity-60">Last updated: {updatedAt}</p>
            <p className={`pt-2 text-sm leading-relaxed ${muted}`}>{intro}</p>
          </div>

          <div className="space-y-6">
            {sections.map((sec) => (
              <section key={sec.title} className="space-y-2">
                <h2 className="text-base sm:text-lg font-semibold tracking-tight">
                  {sec.title}
                </h2>
                <p className={`text-xs sm:text-sm leading-relaxed ${muted}`}>
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </article>
      </div>

      <SiteFooter isDark={isDark} />
    </main>
  );
}
