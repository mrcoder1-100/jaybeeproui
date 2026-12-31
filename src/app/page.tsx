"use client";

import { useEffect, useState } from "react";
import { LandingHero } from "@/components/landing/LandingHero";
import { HomeSection } from "@/components/landing/HomeSection";
import { DiscussSection } from "@/components/landing/DiscussSection";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { LocationLanguagePrompt } from "@/components/shared/LocationLanguagePrompt";

export default function Home() {
  const [isDark, setIsDark] = useState(false);
  const [showDiscuss, setShowDiscuss] = useState(false);

  // Load persisted theme + start cleanly at the top Landing Intro on every browser refresh
  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash === "#home-section") {
      window.history.replaceState(null, "", "/");
      setTimeout(() => {
        document
          .getElementById("home-section")
          ?.scrollIntoView({ behavior: "instant" });
      }, 20);
    } else {
      window.scrollTo(0, 0);
    }
    const onTourStart = () => setShowDiscuss(true);
    const onTourExit = () => {
      setShowDiscuss(false);
      setTimeout(() => {
        document
          .getElementById("home-section")
          ?.scrollIntoView({ behavior: "instant" });
      }, 20);
    };
    window.addEventListener("advocatepro:tour-start", onTourStart);
    window.addEventListener("advocatepro:tour-exit-discuss", onTourExit);
    return () => {
      window.removeEventListener("advocatepro:tour-start", onTourStart);
      window.removeEventListener("advocatepro:tour-exit-discuss", onTourExit);
    };
  }, []);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      applyTheme(next);
      return next;
    });
  };

  if (showDiscuss) {
    return (
      <main
        className={`min-h-screen w-full transition-colors duration-300 ${
          isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
        }`}
      >
        <DiscussSection
          autoStart
          isDark={isDark}
          onBackToHome={() => {
            setShowDiscuss(false);
            setTimeout(() => {
              document
                .getElementById("home-section")
                ?.scrollIntoView({ behavior: "instant" });
            }, 20);
          }}
        />
      </main>
    );
  }

  return (
    <main
      className={`min-h-screen w-full transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <LandingHero isDark={isDark} />
      <HomeSection
        isDark={isDark}
        onStart={() => setShowDiscuss(true)}
        onToggleTheme={handleToggleTheme}
      />
      <LocationLanguagePrompt isDark={isDark} />
    </main>
  );
}
