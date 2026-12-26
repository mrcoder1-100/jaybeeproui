"use client";

import { useEffect, useState } from "react";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { StressBusterHub } from "@/components/stress-buster/StressBusterHub";
import { PageLegalArtworks } from "@/components/shared/LegalArtworkSuite";

export default function StressBusterPage() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden px-6 py-8 transition-colors duration-300 ${
        isDark ? "bg-[#101110] text-[#f3f2ec]" : "bg-[#f5f4ee] text-[#191a18]"
      }`}
    >
      <PageLegalArtworks isDark={isDark} leftMotif="lantern" rightMotif="zenStones" />

      <div className="relative z-10 mx-auto max-w-6xl mb-10">
        <AppNavbar
          isDark={isDark}
          onToggleTheme={() => {
            const next = !isDark;
            setIsDark(next);
            applyTheme(next);
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <StressBusterHub isDark={isDark} />
      </div>
    </main>
  );
}
