"use client";

import { useEffect, useState } from "react";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { PageLegalArtworks } from "@/components/shared/LegalArtworkSuite";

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
        isDark ? "bg-[#101110] text-[#f3f2ec]" : "bg-[#f5f4ee] text-[#191a18]"
      }`}
    >
      <PageLegalArtworks
        isDark={isDark}
        leftMotif="owlWisdom"
        rightMotif="lawLibrary"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-8">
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
