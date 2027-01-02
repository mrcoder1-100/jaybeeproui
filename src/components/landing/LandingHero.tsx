"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { JaybeeIntroAnimation } from "./JaybeeIntroAnimation";
import { getSavedAudioLanguage } from "@/lib/transliteration";

interface LandingHeroProps {
  isDark: boolean;
}

export function LandingHero({ isDark }: LandingHeroProps) {
  const [introComplete, setIntroComplete] = useState(false);
  const scrollCueAudioRef = useRef<HTMLAudioElement | null>(null);
  const playedCueRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const audioLang = getSavedAudioLanguage();
    const src =
      audioLang !== "en"
        ? `/audio/${audioLang}/scroll-to-explore.mp3`
        : "/audio/scroll-to-explore.mp3";
    const preloaded = new Audio(src);
    preloaded.preload = "auto";
    preloaded.load();
    scrollCueAudioRef.current = preloaded;

    return () => {
      preloaded.pause();
      if (scrollCueAudioRef.current === preloaded) {
        scrollCueAudioRef.current = null;
      }
    };
  }, []);

  const playScrollCue = useCallback(() => {
    if (playedCueRef.current || typeof window === "undefined") return;
    if (window.scrollY > window.innerHeight * 0.35) return;
    playedCueRef.current = true;
    const audioLang = getSavedAudioLanguage();
    const src =
      audioLang !== "en"
        ? `/audio/${audioLang}/scroll-to-explore.mp3`
        : "/audio/scroll-to-explore.mp3";
    const audio =
      scrollCueAudioRef.current && scrollCueAudioRef.current.src.endsWith(src)
        ? scrollCueAudioRef.current
        : new Audio(src);
    scrollCueAudioRef.current = audio;
    audio.play().catch(() => {
      // Mobile browsers require a completed tap (click/touchend) to unlock audio.play()
      const unlock = () => {
        window.removeEventListener("touchend", unlock);
        window.removeEventListener("click", unlock);
        window.removeEventListener("keydown", unlock);
        if (window.scrollY <= window.innerHeight * 0.35) {
          audio.play().catch(() => {});
        }
      };
      window.addEventListener("touchend", unlock, { once: true, passive: true });
      window.addEventListener("click", unlock, { once: true });
      window.addEventListener("keydown", unlock, { once: true });
    });
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
    playScrollCue();
  }, [playScrollCue]);

  const scrollToHome = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        const unlock = new SpeechSynthesisUtterance("");
        unlock.volume = 0;
        window.speechSynthesis.speak(unlock);
      } catch {
        // ignore
      }
    }
    const homeEl = document.getElementById("home-section");
    if (homeEl) {
      homeEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      aria-label="JAYBEE Introduction"
      onClick={() => {
        if (
          introComplete &&
          typeof window !== "undefined" &&
          window.innerWidth < 768
        ) {
          scrollToHome();
        }
      }}
      className={`relative h-[100dvh] min-h-[540px] w-full flex flex-col items-center justify-between overflow-hidden bg-transparent transition-colors duration-300 ${
        isDark ? "text-[#edf3f7]" : "text-[#12202b]"
      }`}
    >
      {/* Crisp Vector React + Framer Motion Intro Animation */}
      <div className="relative flex-1 w-full flex items-center justify-center px-3 sm:px-4 pt-1 pb-8 sm:pt-6 sm:pb-0 min-h-0">
        <JaybeeIntroAnimation
          isDark={isDark}
          onComplete={handleIntroComplete}
        />
      </div>

      {/* Bottom Scroll-Down Cue (only appears after intro completes) */}
      <div className="relative z-20 h-16 pb-7 sm:pb-5 pt-1 flex justify-center items-center">
        <AnimatePresence>
          {introComplete && (
            <motion.button
              type="button"
              onClick={scrollToHome}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              aria-label="Scroll down to Home"
              className={`group flex flex-col items-center gap-1 text-[11px] font-medium tracking-[0.2em] uppercase cursor-pointer transition-colors ${
                isDark
                  ? "text-[#edf3f7]/80 hover:text-white"
                  : "text-[#12202b]/75 hover:text-[#12202b]"
              }`}
            >
              <span>Scroll</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`flex h-7 w-7 items-center justify-center rounded-full border ${
                  isDark
                    ? "border-white/25 bg-[#13222e] text-white"
                    : "border-[#12202b]/20 bg-[#e6eff5] text-[#12202b]"
                }`}
              >
                <ChevronDownIcon className="h-3.5 w-3.5" />
              </motion.span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
