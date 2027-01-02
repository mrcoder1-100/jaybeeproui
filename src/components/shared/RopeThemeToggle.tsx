"use client";

import { useRef } from "react";
import { flushSync } from "react-dom";
import { motion } from "framer-motion";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { tr, useAppLanguage } from "@/lib/transliteration";

interface RopeThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  inline?: boolean;
}

/**
 * Wall-plate rocker switch theme toggle (Light / Dark) with View Transition ripple.
 * Previous pull-rope toggle is preserved in RopeThemeToggle.v1.tsx.
 */
export function RopeThemeToggle({
  isDark,
  onToggle,
  inline = false,
}: RopeThemeToggleProps) {
  const switchRef = useRef<HTMLButtonElement>(null);
  const lang = useAppLanguage();

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect =
      switchRef.current?.getBoundingClientRect() ??
      e.currentTarget.getBoundingClientRect();
    const x = Math.round(rect.left + rect.width / 2);
    const y = Math.round(rect.top + rect.height / 2);

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    if (typeof doc.startViewTransition === "function") {
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const goingToDark = !isDark;
      const root = document.documentElement;
      root.style.setProperty("--vt-x", `${x}px`);
      root.style.setProperty("--vt-y", `${y}px`);
      root.style.setProperty("--vt-r", `${endRadius}px`);
      root.classList.add("no-theme-transition");
      root.classList.add(goingToDark ? "dark-reveal" : "light-reveal");

      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          onToggle();
        });
      });

      transition.finished.finally(() => {
        root.classList.remove("dark-reveal");
        root.classList.remove("light-reveal");
        root.classList.remove("no-theme-transition");
      });
      return;
    }

    onToggle();
  };

  return (
    <div
      className={
        inline
          ? "relative inline-flex items-center select-none"
          : "fixed right-6 top-5 z-40 inline-flex items-center select-none"
      }
    >
      {/* Outer Wall-Switch Plate */}
      <button
        ref={switchRef}
        type="button"
        role="switch"
        data-no-transliterate="true"
        aria-checked={isDark}
        onClick={handleToggle}
        aria-label={isDark ? "Switch to Light mode" : "Switch to Dark mode"}
        title={isDark ? "Switch to Light mode" : "Switch to Dark mode"}
        style={{ perspective: "260px" }}
        className={`group relative flex items-center justify-center rounded-xl border p-1 transition-colors cursor-pointer focus:outline-none ${
          inline ? "h-12 w-13" : "h-14 w-15"
        } ${
          isDark
            ? "border-white/25 bg-[#0f1c26] shadow-[inset_0_2px_4px_rgba(0,0,0,0.6),0_4px_12px_rgba(0,0,0,0.35)]"
            : "border-[#12202b]/20 bg-[#eef3f7] shadow-[inset_0_1px_2px_rgba(255,255,255,0.9),0_4px_12px_rgba(18,32,43,0.12)]"
        }`}
      >
        {/* Inner Rocker Paddle */}
        <motion.span
          animate={{
            rotateX: isDark ? -14 : 14,
          }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          className={`flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-lg border transition-colors ${
            isDark
              ? "border-white/20 bg-gradient-to-b from-[#1e3547] to-[#13222e] text-[#fde68a] shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
              : "border-black/10 bg-gradient-to-b from-white to-[#dfe8ef] text-[#12202b] shadow-[0_2px_5px_rgba(18,32,43,0.15)]"
          }`}
        >
          {isDark ? (
            <MoonIcon className="h-4 w-4 shrink-0" />
          ) : (
            <SunIcon className="h-4 w-4 shrink-0" />
          )}
          <span className="text-[8px] font-bold uppercase tracking-wider leading-none opacity-85">
            {tr(isDark ? "Dark" : "Light", lang)}
          </span>
        </motion.span>
      </button>
    </div>
  );
}
