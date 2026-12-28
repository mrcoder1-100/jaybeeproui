"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { motion } from "framer-motion";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";

interface RopeThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  inline?: boolean;
}

export function RopeThemeToggle({
  isDark,
  onToggle,
  inline = false,
}: RopeThemeToggleProps) {
  const [pulling, setPulling] = useState(false);
  const [hovered, setHovered] = useState(false);
  const pendantRef = useRef<HTMLSpanElement>(null);

  const handlePull = (e: React.MouseEvent<HTMLButtonElement>) => {
    setPulling(true);
    setTimeout(() => setPulling(false), 320);

    const rect =
      pendantRef.current?.getBoundingClientRect() ??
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

  const ropeHeight = inline ? 22 : 54;
  const pullOffset = pulling ? 10 : hovered ? 3 : 0;
  const ropeScaleY = (ropeHeight + pullOffset) / ropeHeight;

  return (
    <div
      className={
        inline
          ? "relative flex flex-col items-center select-none -mt-3.5"
          : "fixed right-7 top-0 z-40 flex flex-col items-center select-none"
      }
    >
      {/* Anchor Holder (sits on top of rope end so it never detaches) */}
      <div
        className={`relative z-10 h-2 w-5 rounded-b-full transition-colors ${
          isDark ? "bg-white/45" : "bg-[#12202b]/40"
        }`}
      />

      {/* Interactive Pull Rope + Handle */}
      <button
        type="button"
        onClick={handlePull}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={
          isDark ? "Pull rope for Light theme" : "Pull rope for Dark theme"
        }
        title={isDark ? "Pull for Light mode" : "Pull for Dark mode"}
        className="group relative flex flex-col items-center cursor-pointer focus:outline-none -mt-0.5"
      >
        {/* Rope stretches from top anchor (origin-top) so zero gap ever appears */}
        <motion.svg
          width="10"
          height={ropeHeight}
          viewBox={`0 0 10 ${ropeHeight}`}
          animate={{ scaleY: ropeScaleY }}
          transition={{ type: "spring", stiffness: 380, damping: 18 }}
          style={{ originY: 0 }}
          className="overflow-visible"
        >
          <path
            d={
              inline
                ? "M 5 0 Q 7 6 5 11 Q 3 16 5 22"
                : "M 5 0 Q 7 9 5 18 Q 3 27 5 36 Q 7 45 5 54"
            }
            fill="none"
            stroke={isDark ? "#d6d3c9" : "#3a3b36"}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d={
              inline
                ? "M 5 0 Q 3 6 5 11 Q 7 16 5 22"
                : "M 5 0 Q 3 9 5 18 Q 7 27 5 36 Q 3 45 5 54"
            }
            fill="none"
            stroke={isDark ? "#78766d" : "#8c897d"}
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />
        </motion.svg>

        {/* Knot + Pendant move down by exact stretch amount */}
        <motion.div
          animate={{ y: pullOffset }}
          transition={{ type: "spring", stiffness: 380, damping: 18 }}
          className="flex flex-col items-center -mt-1"
        >
          <span
            className={`h-1.5 w-2 rounded-full ${
              isDark ? "bg-[#d6d3c9]" : "bg-[#3a3b36]"
            }`}
          />

          <span
            ref={pendantRef}
            className={`mt-0.5 flex items-center justify-center rounded-full border shadow-md transition-all duration-300 ${
              inline ? "h-8 w-8" : "h-9 w-9"
            } ${
              isDark
                ? "bg-[#13222e]/80 backdrop-blur-xl border-[#477894] text-[#fde68a] shadow-[0_0_16px_rgba(31,122,88,0.45)] group-hover:bg-[#477894] group-hover:text-white"
                : "bg-white/95 backdrop-blur-xl border-[#d8d5c9] text-[#12202b] shadow-[0_4px_14px_rgba(25,26,24,0.12)] group-hover:bg-[#12202b] group-hover:text-white"
            }`}
          >
            {isDark ? (
              <SunIcon className="h-4 w-4" />
            ) : (
              <MoonIcon className="h-4 w-4" />
            )}
          </span>
        </motion.div>
      </button>
    </div>
  );
}
