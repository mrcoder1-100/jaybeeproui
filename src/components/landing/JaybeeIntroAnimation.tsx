"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckIcon, FolderIcon, DocumentTextIcon } from "@heroicons/react/24/solid";

interface JaybeeIntroAnimationProps {
  isDark: boolean;
  onComplete?: () => void;
}

// 0: Emblem alone, 1: Docs flowing in, 2: 4 radial cards, 4: JAYBEE title card
type Phase = 0 | 1 | 2 | 4;

// Version toggle: set to false (or restore JaybeeIntroAnimation.v1.tsx) to disable Iron Man logo formation
const ENABLE_IRONMAN_LOGO_FORMATION = true;

const PHASE_TIMINGS: { phase: Phase; durationMs: number }[] = [
  { phase: 0, durationMs: ENABLE_IRONMAN_LOGO_FORMATION ? 3200 : 1100 },
  { phase: 1, durationMs: 1600 },
  { phase: 2, durationMs: 2200 },
  { phase: 4, durationMs: 3200 },
];

const INCOMING_DOCS = [
  { id: "d1", startX: -260, startY: -120, delay: 0 },
  { id: "d2", startX: 260, startY: -110, delay: 0.15 },
  { id: "d3", startX: -280, startY: 70, delay: 0.3 },
  { id: "d4", startX: 270, startY: 85, delay: 0.45 },
  { id: "d5", startX: -140, startY: -190, delay: 0.2 },
  { id: "d6", startX: 150, startY: 165, delay: 0.35 },
];

export function JaybeeIntroAnimation({
  isDark,
  onComplete,
}: JaybeeIntroAnimationProps) {
  const [phase, setPhase] = useState<Phase>(0);

  useEffect(() => {
    let idx = 0;
    let timer: ReturnType<typeof setTimeout>;
    let completeTimer: ReturnType<typeof setTimeout>;

    const advance = () => {
      const current = PHASE_TIMINGS[idx];
      setPhase(current.phase);
      if (idx < PHASE_TIMINGS.length - 1) {
        timer = setTimeout(() => {
          idx += 1;
          advance();
        }, current.durationMs);
      } else if (onComplete) {
        completeTimer = setTimeout(onComplete, 450);
      }
    };

    advance();
    return () => {
      clearTimeout(timer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const cardSurface = isDark
    ? "bg-[#13222e] border-white/15 text-[#edf3f7] shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
    : "bg-white/85 border-white/75 text-[#12202b] shadow-[0_12px_40px_rgba(44,82,108,0.16)]";

  const mutedBar = isDark ? "bg-white/20" : "bg-[#477894]/18";
  const accentColor = isDark ? "#679ec0" : "#477894";

  // Emblem vertical offset by phase
  const emblemY = phase === 4 ? -45 : 0;
  const emblemScale = phase === 4 ? 0.86 : 1;

  return (
    <div className="relative w-full max-w-5xl h-[540px] sm:h-[580px] flex items-center justify-center select-none">
      {/* Phase 1: Incoming Floating Documents */}
      <AnimatePresence>
        {phase === 1 &&
          INCOMING_DOCS.map((doc) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, x: doc.startX, y: doc.startY, scale: 0.9 }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: [doc.startX, doc.startX * 0.45, 0],
                y: [doc.startY, doc.startY * 0.45, 0],
                scale: [0.9, 1, 0.5],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.35, delay: doc.delay, ease: "easeInOut" }}
              className={`absolute z-10 flex h-11 w-9 items-center justify-center rounded-lg border ${isDark
                ? "bg-[#13222e] border-white/25 text-white"
                : "bg-white border-white/80 text-[#12202b] shadow-md"
                }`}
            >
              <DocumentTextIcon className="h-5 w-5" />
            </motion.div>
          ))}
      </AnimatePresence>

      {/* Connector Lines for Phase 2 (Radial) */}
      <AnimatePresence>
        {phase === 2 && (
          <motion.svg
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full hidden md:block"
          >
            <line
              x1="50"
              y1="50"
              x2="20"
              y2="22"
              stroke={accentColor}
              strokeWidth="0.28"
              strokeDasharray="1.2 1.2"
              opacity="0.45"
            />
            <line
              x1="50"
              y1="50"
              x2="80"
              y2="22"
              stroke={accentColor}
              strokeWidth="0.28"
              strokeDasharray="1.2 1.2"
              opacity="0.45"
            />
            <line
              x1="50"
              y1="50"
              x2="20"
              y2="78"
              stroke={accentColor}
              strokeWidth="0.28"
              strokeDasharray="1.2 1.2"
              opacity="0.45"
            />
            <line
              x1="50"
              y1="50"
              x2="80"
              y2="78"
              stroke={accentColor}
              strokeWidth="0.28"
              strokeDasharray="1.2 1.2"
              opacity="0.45"
            />
          </motion.svg>
        )}
      </AnimatePresence>

      {/* Center JAYBEE Scales-of-Justice Emblem */}
      <motion.div
        animate={{ y: emblemY, scale: emblemScale }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 flex items-center justify-center"
      >
        {/* Ambient Glow behind Emblem */}
        <div
          className={`absolute h-64 w-64 rounded-full blur-3xl transition-opacity duration-500 ${isDark ? "bg-white/10 opacity-100" : "bg-black/5 opacity-80"
            }`}
        />

        {/* Rotating Outer Arcs */}
        <motion.svg
          viewBox="0 0 260 260"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="absolute h-60 w-60 sm:h-64 sm:w-64"
          fill="none"
        >
          <circle
            cx="130"
            cy="130"
            r="122"
            stroke={accentColor}
            strokeWidth="2"
            strokeDasharray="110 260"
            strokeLinecap="round"
            opacity="0.65"
          />
          <circle
            cx="130"
            cy="130"
            r="116"
            stroke={accentColor}
            strokeWidth="1.5"
            strokeDasharray="85 280"
            strokeDashoffset="180"
            strokeLinecap="round"
            opacity="0.35"
          />
        </motion.svg>

        {/* Main Emblem Disc */}
        <motion.div
          initial={
            ENABLE_IRONMAN_LOGO_FORMATION
              ? { scale: 0.84, opacity: 0 }
              : false
          }
          animate={
            ENABLE_IRONMAN_LOGO_FORMATION
              ? { scale: [0.84, 1, 1.03, 1], opacity: 1 }
              : { scale: 1, opacity: 1 }
          }
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className={`relative flex h-48 w-48 sm:h-52 sm:w-52 items-center justify-center rounded-full border transition-colors duration-300 ${isDark
            ? "bg-[#12202b] border-[#477894]/40 shadow-[0_0_50px_rgba(157,133,255,0.2)]"
            : "bg-white border-white/80 shadow-[0_18px_50px_rgba(20,12,46,0.2)]"
            }`}
        >
          {/* Crisp SVG Scales Emblem [ | ] — Iron Man Suit Piece-by-Piece Formation */}
          <svg
            viewBox="0 0 160 160"
            className="h-32 w-32 sm:h-36 sm:w-36 overflow-visible"
            fill="none"
          >
            {/* Outer Ring of Orb (flies down from top) */}
            <motion.circle
              cx="80"
              cy="28"
              r="11"
              fill={isDark ? "#171717" : "#f5f5f5"}
              stroke={isDark ? "#525252" : "#a3a3a3"}
              strokeWidth="1.5"
              initial={
                ENABLE_IRONMAN_LOGO_FORMATION
                  ? { y: -150, scale: 0.3, opacity: 0 }
                  : false
              }
              animate={{ y: 0, scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 85,
                damping: 18,
                delay: ENABLE_IRONMAN_LOGO_FORMATION ? 1.4 : 0,
              }}
            />
            {/* Core Orb (locks into ring) */}
            <motion.circle
              cx="80"
              cy="28"
              r="5.5"
              fill={accentColor}
              initial={
                ENABLE_IRONMAN_LOGO_FORMATION
                  ? { y: -180, scale: 0.2, opacity: 0 }
                  : false
              }
              animate={{
                y: 0,
                scale: [1, 1.25, 1],
                opacity: [0.85, 1, 0.85],
              }}
              transition={{
                y: {
                  type: "spring",
                  stiffness: 90,
                  damping: 18,
                  delay: ENABLE_IRONMAN_LOGO_FORMATION ? 1.65 : 0,
                },
                scale: { duration: 2, repeat: Infinity, delay: 2.1 },
                opacity: { duration: 2, repeat: Infinity, delay: 2.1 },
              }}
            />

            {/* Top Horizontal Bar (drops in from above) */}
            <motion.line
              x1="44"
              y1="48"
              x2="116"
              y2="48"
              stroke={isDark ? "#f8fafc" : "#0f172a"}
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={
                ENABLE_IRONMAN_LOGO_FORMATION
                  ? { y: -120, scaleX: 0.35, opacity: 0 }
                  : false
              }
              animate={{ y: 0, scaleX: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 19,
                delay: ENABLE_IRONMAN_LOGO_FORMATION ? 0.88 : 0,
              }}
            />
            {/* Center Vertical Pillar (shoots up from bottom) */}
            <motion.line
              x1="80"
              y1="48"
              x2="80"
              y2="132"
              stroke={isDark ? "#f8fafc" : "#0f172a"}
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={
                ENABLE_IRONMAN_LOGO_FORMATION
                  ? { y: 140, scaleY: 0.4, opacity: 0 }
                  : false
              }
              animate={{ y: 0, scaleY: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 19,
                delay: ENABLE_IRONMAN_LOGO_FORMATION ? 0.62 : 0,
              }}
            />
            {/* Base Bar (slides up from bottom) */}
            <motion.line
              x1="62"
              y1="132"
              x2="98"
              y2="132"
              stroke={isDark ? "#f8fafc" : "#0f172a"}
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={
                ENABLE_IRONMAN_LOGO_FORMATION
                  ? { y: 110, scaleX: 0.3, opacity: 0 }
                  : false
              }
              animate={{ y: 0, scaleX: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 19,
                delay: ENABLE_IRONMAN_LOGO_FORMATION ? 1.14 : 0,
              }}
            />
            {/* Left Bracket [ (flies in from left wing) */}
            <motion.path
              d="M 62 62 H 46 V 114 H 62"
              stroke={isDark ? "#f8fafc" : "#0f172a"}
              strokeWidth="3.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={
                ENABLE_IRONMAN_LOGO_FORMATION
                  ? { x: -160, y: -35, rotate: -22, opacity: 0 }
                  : false
              }
              animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 75,
                damping: 18,
                delay: ENABLE_IRONMAN_LOGO_FORMATION ? 0.15 : 0,
              }}
            />
            {/* Right Bracket ] (flies in from right wing) */}
            <motion.path
              d="M 98 62 H 114 V 114 H 98"
              stroke={isDark ? "#f8fafc" : "#0f172a"}
              strokeWidth="3.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={
                ENABLE_IRONMAN_LOGO_FORMATION
                  ? { x: 160, y: 35, rotate: 22, opacity: 0 }
                  : false
              }
              animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 75,
                damping: 18,
                delay: ENABLE_IRONMAN_LOGO_FORMATION ? 0.38 : 0,
              }}
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Phase 2: 4 Radial Cards */}
      <AnimatePresence>
        {phase === 2 && (
          <>
            {/* Top-Left: Document analysis */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75, x: 40, y: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45 }}
              className={`hidden md:block absolute z-20 left-6 lg:left-12 top-12 w-56 rounded-2xl border p-4 ${cardSurface}`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`h-2 w-2 rounded-full ${isDark ? "bg-white" : "bg-black"}`} />
                <span className="text-xs font-semibold">Document analysis</span>
              </div>
              <div className="space-y-2">
                <div className={`h-2 w-4/5 rounded-full ${isDark ? "bg-white/75" : "bg-black/75"}`} />
                <div className={`h-2 w-full rounded-full ${mutedBar}`} />
                <div className={`h-2 w-3/4 rounded-full ${mutedBar}`} />
              </div>
            </motion.div>

            {/* Top-Right: Summary */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75, x: -40, y: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className={`hidden md:block absolute z-20 right-6 lg:right-12 top-12 w-56 rounded-2xl border p-4 ${cardSurface}`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`h-2 w-2 rounded-full ${isDark ? "bg-white" : "bg-black"}`} />
                <span className="text-xs font-semibold">Summary</span>
              </div>
              <div className="space-y-2">
                {[1, 2, 3].map((row) => (
                  <div key={row} className="flex items-center gap-2">
                    <span className={`h-1.5 w-1.5 rounded-full ${isDark ? "bg-white/60" : "bg-black/60"}`} />
                    <div className={`h-2 flex-1 rounded-full ${mutedBar}`} />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Bottom-Left: Email draft */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75, x: 40, y: -40 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className={`hidden md:block absolute z-20 left-6 lg:left-12 bottom-12 w-56 rounded-2xl border p-4 ${cardSurface}`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className={`h-2 w-2 rounded-full ${isDark ? "bg-white" : "bg-black"}`} />
                <span className="text-xs font-semibold">Email draft</span>
              </div>
              <p className="text-[11px] opacity-60 mb-2.5">
                Subject: Contract review
              </p>
              <div className="space-y-2">
                <div className={`h-2 w-full rounded-full ${mutedBar}`} />
                <div className={`h-2 w-4/5 rounded-full ${mutedBar}`} />
              </div>
            </motion.div>

            {/* Bottom-Right: File organiser */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75, x: -40, y: -40 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className={`hidden md:block absolute z-20 right-6 lg:right-12 bottom-12 w-56 rounded-2xl border p-4 ${cardSurface}`}
            >
              <div className="flex items-center gap-2 mb-2.5">
                <span className={`h-2 w-2 rounded-full ${isDark ? "bg-white" : "bg-black"}`} />
                <span className="text-xs font-semibold">File organiser</span>
              </div>
              <div className="space-y-1.5 text-[11px]">
                {["Contracts", "Notices", "Case files"].map((name) => (
                  <div
                    key={name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-1.5">
                      <FolderIcon className={`h-3.5 w-3.5 ${isDark ? "text-white/80" : "text-black/80"}`} />
                      <span>{name}</span>
                    </div>
                    <CheckIcon className={`h-3.5 w-3.5 ${isDark ? "text-white" : "text-black"}`} />
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Phase 4: JAYBEE Identity Reveal Card */}
      <AnimatePresence>
        {phase === 4 && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute bottom-10 sm:bottom-12 z-30 w-[92%] max-w-xl rounded-3xl border px-6 py-6 sm:py-7 text-center ${cardSurface}`}
          >
            <h1 className="text-2xl sm:text-3xl font-bold tracking-[0.22em] ml-[0.22em]">
              ADVOCATEPRO
            </h1>
            <div
              className={`mx-auto my-3 h-[2px] w-36 rounded-full ${
                isDark ? "bg-[#477894]/45" : "bg-[#12202b]/30"
              }`}
            />
            <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase opacity-75">
              Your Superintelligent AI Law Assistant
            </p>
            <p className="mt-1.5 text-[11px] font-medium tracking-[0.2em] uppercase opacity-55">
              Powered by JAYBEE
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
