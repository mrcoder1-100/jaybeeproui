"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { JaybeeIntroAnimation } from "./JaybeeIntroAnimation";

interface LandingHeroProps {
  isDark: boolean;
}

export function LandingHero({ isDark }: LandingHeroProps) {
  const [introComplete, setIntroComplete] = useState(false);
  const scrollCueAudioRef = useRef<HTMLAudioElement | null>(null);
  const playedCueRef = useRef(false);

  const playScrollCue = useCallback(() => {
    if (playedCueRef.current || typeof window === "undefined") return;
    if (window.scrollY > window.innerHeight * 0.35) return;
    playedCueRef.current = true;
    const audio = new Audio("/audio/scroll-to-explore.mp3");
    scrollCueAudioRef.current = audio;
    audio.play().catch(() => {
      // If browser blocks autoplay before first gesture, retry once on first pointer/key
      const unlock = () => {
        window.removeEventListener("pointerdown", unlock);
        window.removeEventListener("keydown", unlock);
        if (window.scrollY <= window.innerHeight * 0.35) {
          audio.play().catch(() => {});
        }
      };
      window.addEventListener("pointerdown", unlock, { once: true });
      window.addEventListener("keydown", unlock, { once: true });
    });
  }, []);

  useEffect(() => {
    return () => {
      if (scrollCueAudioRef.current) {
        scrollCueAudioRef.current.pause();
        scrollCueAudioRef.current = null;
      }
    };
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
      className={`relative h-screen w-full flex flex-col items-center justify-between overflow-hidden transition-colors duration-300 ${
        isDark ? "bg-[#101110] text-[#f3f2ec]" : "bg-[#f5f4ee] text-[#191a18]"
      }`}
    >
      {/* Crisp Vector React + Framer Motion Intro Animation */}
      <div className="relative flex-1 w-full flex items-center justify-center px-4 pt-6 min-h-0">
        <JaybeeIntroAnimation
          isDark={isDark}
          onComplete={handleIntroComplete}
        />
      </div>

      {/* Bottom Scroll-Down Cue (only appears after intro completes) */}
      <div className="relative z-20 h-16 pb-5 pt-1 flex justify-center items-center">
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
                  ? "text-white/75 hover:text-white"
                  : "text-black/70 hover:text-black"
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
                className={`flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-md ${
                  isDark
                    ? "border-white/25 bg-black/50"
                    : "border-black/20 bg-white/70"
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
