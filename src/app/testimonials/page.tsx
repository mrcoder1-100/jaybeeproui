"use client";

import { useEffect, useState } from "react";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { PageSideImages } from "@/components/shared/PageSideImages";

export default function TestimonialsPage() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <PageSideImages
        isDark={isDark}
        leftSrc="/images/sides/advocate-briefs.jpg"
        leftAlt="Advocates in Practice"
        rightSrc="/images/sides/indian-high-court.jpg"
        rightAlt="Indian High Court"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-6 sm:pt-8">
        <AppNavbar
          isDark={isDark}
          onToggleTheme={() => {
            const next = !isDark;
            setIsDark(next);
            applyTheme(next);
          }}
        />
      </div>

      <TestimonialsSection isDark={isDark} />
    </main>
  );
}
