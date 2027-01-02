"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  ExclamationTriangleIcon,
  BuildingLibraryIcon,
  SparklesIcon,
  SpeakerWaveIcon,
  PauseIcon,
  PlayIcon,
  StopIcon,
  ChatBubbleLeftEllipsisIcon,
  ArrowPathIcon,
  ClockIcon,
  BoltIcon,
} from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { PageSideImages } from "@/components/shared/PageSideImages";
import {
  getSavedAudioLanguage,
  stopLocalizedAudio,
  useAudioLanguage,
} from "@/lib/transliteration";

const DELIVERABLES = [
  {
    title: "Client & Counsel Mail Draft",
    desc: "Ready-to-send correspondence tailored to the case.",
    icon: EnvelopeIcon,
  },
  {
    title: "Executive Legal Summary",
    desc: "Parties, dates, obligations & key citations extracted.",
    icon: DocumentTextIcon,
  },
  {
    title: "Clause Risk Flags",
    desc: "Uncapped liability & hidden traps spotted early.",
    icon: ExclamationTriangleIcon,
  },
  {
    title: "Advocate Action Tasks",
    desc: "Completed vs. pending checklist organized for you.",
    icon: ClipboardDocumentListIcon,
  },
  {
    title: "Live Court Board Sync",
    desc: "Hearing alerts & display board tracking linked.",
    icon: BuildingLibraryIcon,
  },
];

export default function ProactiveIntelligencePage() {
  const [isDark, setIsDark] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioLang = useAudioLanguage();

  const getProactiveSrc = useCallback((lang: string) => {
    return lang && lang !== "en"
      ? `/audio/${lang}/proactive.mp3`
      : "/audio/proactive.mp3";
  }, []);

  const playExplanation = useCallback(() => {
    stopLocalizedAudio();
    const activeLang = getSavedAudioLanguage();
    const src = getProactiveSrc(activeLang);
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.src.endsWith(src)) {
      audio.src = src;
    }
    audio.currentTime = 0;
    setIsPaused(false);
    audio
      .play()
      .then(() => {
        setIsSpeaking(true);
      })
      .catch(() => {
        setIsSpeaking(false);
      });
  }, [getProactiveSrc]);

  const pauseExplanation = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
    }
    setIsSpeaking(false);
    setIsPaused(true);
  }, []);

  const resumeExplanation = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio
      .play()
      .then(() => {
        setIsSpeaking(true);
        setIsPaused(false);
      })
      .catch(() => {
        setIsSpeaking(false);
      });
  }, []);

  const stopExplanation = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsSpeaking(false);
    setIsPaused(false);
  }, []);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  useEffect(() => {
    const activeLang = getSavedAudioLanguage();
    const audio = new Audio(getProactiveSrc(activeLang));
    audioRef.current = audio;

    const handleEnded = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    audio.addEventListener("ended", handleEnded);

    // Auto-start JAYBEE's voice explanation after 2.2 seconds (unless guided tour is driving audio)
    const isTourActive =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("advocatepro-tour-active") === "1";

    const autoTimer = !isTourActive
      ? setTimeout(() => {
          audio
            .play()
            .then(() => setIsSpeaking(true))
            .catch(() => setIsSpeaking(false));
        }, 2200)
      : null;

    return () => {
      if (autoTimer) clearTimeout(autoTimer);
      audio.removeEventListener("ended", handleEnded);
      audio.pause();
      setIsSpeaking(false);
      setIsPaused(false);
    };
  }, [audioLang, getProactiveSrc]);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      applyTheme(next);
      return next;
    });
  };

  const surface = isDark
    ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15 text-[#edf3f7]"
    : "bg-white/95 backdrop-blur-xl border-white/70 text-[#12202b]";
  const muted = isDark ? "text-white/65" : "text-[#12202b]/65";
  const subtleBg = isDark ? "bg-white/[0.04]" : "bg-white/60";

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <PageSideImages
        isDark={isDark}
        leftSrc="/images/capabilities/proactive-brain.jpg"
        leftAlt="Proactive Legal Intelligence"
        rightSrc="/images/blog/criminal-bns.jpg"
        rightAlt="Legal Research & Statutes"
      />
      <div className="relative z-30 mx-auto max-w-6xl px-4 sm:px-6 pt-6 sm:pt-8">
        <AppNavbar isDark={isDark} onToggleTheme={handleToggleTheme} />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-10 sm:space-y-12">
        {/* Hero + Minimal 3D Floating Core + Catchy Marketing Quotes */}
        <section className="text-center max-w-3xl mx-auto space-y-5">
          {/* Minimal 3D Orbital JAYBEE Core */}
          <div className="flex justify-center" style={{ perspective: "900px" }}>
            <motion.div
              animate={{
                rotateY: [0, 360],
              }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative h-20 w-20 flex items-center justify-center"
            >
              <div
                className="absolute inset-0 rounded-full border border-[#477894]/40"
                style={{ transform: "rotateX(65deg)" }}
              />
              <div
                className="absolute inset-1 rounded-full border border-[#12202b]/30"
                style={{ transform: "rotateY(65deg)" }}
              />
              <motion.div
                animate={
                  isSpeaking
                    ? { scale: [1, 1.12, 1] }
                    : { y: [0, -4, 0] }
                }
                transition={{
                  duration: isSpeaking ? 1.2 : 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#12202b] text-white shadow-lg shadow-[#12202b]/35"
              >
                <SparklesIcon className="h-6 w-6" />
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] ${
              isDark
                ? "border-[#477894]/50 bg-[#477894]/15 text-[#7fb8db]"
                : "border-[#12202b]/30 bg-[#12202b]/10 text-[#12202b]"
            }`}
          >
            <SparklesIcon className="h-3.5 w-3.5" />
            <span>JAYBEE Brain &middot; Proactive Intelligence</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight leading-[1.08]"
          >
            Not Just a Normal Chatbot.
            <br />
            Proactive Legal Intelligence.
          </motion.h1>

          <motion.blockquote
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`rounded-2xl border px-6 py-4 font-editorial text-lg sm:text-xl italic shadow-sm ${
              isDark
                ? "border-[#477894]/40 bg-[#477894]/10 text-[#edf3f7]"
                : "border-[#12202b]/25 bg-[#12202b]/[0.06] text-[#12202b]"
            }`}
          >
            &ldquo;You don&apos;t have to ask every time what you need. Upload
            your document once &mdash; JAYBEE already knows what a lawyer needs
            and keeps everything ready.&rdquo;
          </motion.blockquote>
        </section>

        {/* JAYBEE Auto-Playing Voice + Synchronized Text Explainer */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className={`rounded-3xl border p-6 sm:p-8 ${surface}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-current/10">
            <div className="flex items-center gap-3.5">
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#12202b] text-white shrink-0">
                <SpeakerWaveIcon className="h-6 w-6" />
                {isSpeaking && (
                  <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-400 animate-ping" />
                )}
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-60">
                  {isSpeaking
                    ? "JAYBEE is Explaining Live..."
                    : isPaused
                      ? "JAYBEE Voice Briefing · Paused"
                      : "JAYBEE Voice Briefing"}
                </p>
                <h2 className="text-lg font-semibold">
                  What is Proactive Intelligence to Lawyers?
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Animated Audio Waveform */}
              <div className="flex items-end gap-1 h-7 px-2">
                {[0.4, 0.95, 0.55, 1, 0.5, 0.85, 0.65].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={
                      isSpeaking
                        ? { height: ["20%", `${h * 100}%`, "25%"] }
                        : { height: "25%" }
                    }
                    transition={
                      isSpeaking
                        ? {
                            duration: 0.7,
                            repeat: Infinity,
                            delay: i * 0.09,
                          }
                        : { duration: 0.2 }
                    }
                    className="w-1 rounded-full bg-[#477894]"
                  />
                ))}
              </div>

              {isSpeaking ? (
                <>
                  <button
                    type="button"
                    onClick={pauseExplanation}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#477894] hover:bg-[#38627a] text-white px-3.5 py-2 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    <PauseIcon className="h-3.5 w-3.5" />
                    <span>Pause</span>
                  </button>
                  <button
                    type="button"
                    onClick={stopExplanation}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-current/15 px-3.5 py-2 text-xs font-semibold cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                  >
                    <StopIcon className="h-3.5 w-3.5" />
                    <span>Stop</span>
                  </button>
                </>
              ) : isPaused ? (
                <>
                  <button
                    type="button"
                    onClick={resumeExplanation}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#477894] hover:bg-[#38627a] text-white px-3.5 py-2 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    <PlayIcon className="h-3.5 w-3.5" />
                    <span>Resume</span>
                  </button>
                  <button
                    type="button"
                    onClick={stopExplanation}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-current/15 px-3.5 py-2 text-xs font-semibold cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                  >
                    <StopIcon className="h-3.5 w-3.5" />
                    <span>Stop</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={playExplanation}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-current/15 px-3.5 py-2 text-xs font-semibold cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <ArrowPathIcon className="h-3.5 w-3.5" />
                  <span>Replay</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Visual 1: Normal Chatbot — Time Wasted Loop */}
            <div
              className={`rounded-2xl border p-5 flex flex-col justify-between ${subtleBg} ${
                isDark ? "border-white/10" : "border-black/10"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider opacity-75">
                    <ClockIcon className="h-4 w-4 text-amber-500" />
                    <span>With a Normal Chatbot</span>
                  </span>
                  <span className="rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 px-2.5 py-0.5 text-[11px] font-semibold">
                    ~45 mins wasted
                  </span>
                </div>

                {/* Animated Step-by-Step Friction Loop */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {[
                    "1. Upload PDF",
                    "2. Prompt Summary",
                    "3. Prompt Risks",
                    "4. Prompt Mail",
                    "5. Copy & Format",
                  ].map((step, i) => (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0.4, scale: 0.96 }}
                      animate={{
                        opacity: [0.55, 1, 0.55],
                        scale: [0.98, 1.02, 0.98],
                      }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        delay: i * 0.45,
                      }}
                      className={`rounded-xl border px-3 py-2 font-medium ${
                        isDark
                          ? "border-white/15 bg-black/30"
                          : "border-black/10 bg-white"
                      }`}
                    >
                      {step}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className={muted}>Manual prompting &amp; waiting</span>
                  <span className="font-semibold text-amber-600 dark:text-amber-300">
                    High Effort
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: "20%" }}
                    animate={{ width: ["25%", "88%", "25%"] }}
                    transition={{ duration: 4.5, repeat: Infinity }}
                    className="h-full rounded-full bg-amber-500"
                  />
                </div>
              </div>
            </div>

            {/* Visual 2: After JAYBEE — Effortless & Ready */}
            <div
              className={`rounded-2xl border p-5 flex flex-col justify-between ${
                isDark
                  ? "border-[#477894]/50 bg-[#477894]/10"
                  : "border-[#12202b]/30 bg-[#12202b]/[0.06]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#12202b] dark:text-[#7fb8db]">
                    <BoltIcon className="h-4 w-4" />
                    <span>After JAYBEE Proactive AI</span>
                  </span>
                  <span className="rounded-full bg-[#12202b] text-white px-2.5 py-0.5 text-[11px] font-semibold">
                    11 sec &middot; Everything Ready
                  </span>
                </div>

                {/* Single Upload -> Auto Workspace Visual */}
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                    className="rounded-xl bg-[#12202b] text-white px-3.5 py-3 text-xs font-semibold shrink-0 shadow-sm"
                  >
                    1 Upload
                  </motion.div>

                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    className="text-[#12202b] dark:text-[#7fb8db] font-bold text-sm"
                  >
                    &rarr;
                  </motion.div>

                  <div className="flex-1 grid grid-cols-2 gap-1.5 text-[11px] font-medium">
                    {[
                      "Mail Draft",
                      "Exec Summary",
                      "Risk Flags",
                      "Court Sync",
                    ].map((tag, i) => (
                      <motion.div
                        key={tag}
                        initial={{ opacity: 0.7 }}
                        animate={{ opacity: [0.75, 1, 0.75] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.25,
                        }}
                        className={`rounded-lg border px-2.5 py-1.5 flex items-center gap-1.5 ${
                          isDark
                            ? "border-[#477894]/40 bg-black/30 text-white"
                            : "border-[#12202b]/25 bg-white text-[#12202b]"
                        }`}
                      >
                        <CheckCircleIcon className="h-3.5 w-3.5 text-[#477894] shrink-0" />
                        <span>{tag}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className={muted}>Advocate peace of mind</span>
                  <span className="font-semibold text-[#12202b] dark:text-[#7fb8db]">
                    100% Ready for Court
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.8, ease: "easeOut" }}
                    className="h-full rounded-full bg-[#12202b]"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Comparison: Normal Chatbot vs JAYBEE Proactive AI */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Normal Chatbot (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={`lg:col-span-5 rounded-3xl border p-6 flex flex-col justify-between ${surface}`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="rounded-full bg-black/10 dark:bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest">
                  Normal Chatbot
                </span>
                <ChatBubbleLeftEllipsisIcon className="h-5 w-5 opacity-50" />
              </div>
              <h3 className="text-lg font-semibold">
                Endless Prompting Every Time
              </h3>
              <p className={`text-xs mt-1 ${muted}`}>
                A normal chatbot waits passively. You have to ask step by step:
              </p>

              <div className="mt-5 space-y-2.5 text-xs">
                {[
                  "“Summarize this 40-page contract for me.”",
                  "“Now check if there are any liability risks.”",
                  "“Okay, now write a mail to my client.”",
                  "“Now list the pending action items.”",
                ].map((prompt, i) => (
                  <motion.div
                    key={prompt}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.35 + i * 0.1 }}
                    className={`rounded-xl border px-3.5 py-2.5 ${subtleBg} ${
                      isDark ? "border-white/10" : "border-black/10"
                    }`}
                  >
                    {prompt}
                  </motion.div>
                ))}
              </div>
            </div>

            <p className={`mt-6 pt-4 border-t border-current/10 text-xs italic ${muted}`}>
              Time lost writing prompts instead of arguing your case.
            </p>
          </motion.div>

          {/* Right: JAYBEE Proactive AI Card (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={`lg:col-span-7 rounded-3xl border p-6 flex flex-col justify-between ${
              isDark
                ? "bg-[#13222e]/80 backdrop-blur-xl border-[#477894]/60"
                : "bg-white/95 backdrop-blur-xl border-[#12202b]/40"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="rounded-full bg-[#12202b] text-white px-3 py-1 text-[10px] font-semibold uppercase tracking-widest">
                  JAYBEE Proactive AI
                </span>
                <span className="text-xs font-semibold text-[#477894]">
                  1 Upload &rarr; Everything Ready
                </span>
              </div>
              <h3 className="text-lg font-semibold">
                Upload Once. JAYBEE Prepares Everything Automatically.
              </h3>
              <p className={`text-xs mt-1 ${muted}`}>
                Because JAYBEE understands legal workflows, one document upload
                instantly builds your entire advocate desk:
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DELIVERABLES.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 + idx * 0.08 }}
                      whileHover={{ y: -3, scale: 1.02 }}
                      className={`rounded-2xl border p-3.5 flex items-start gap-3 transition-shadow hover:shadow-md ${subtleBg} ${
                        isDark ? "border-white/10" : "border-black/10"
                      }`}
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#12202b] text-white shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold flex items-center gap-1.5">
                          <span>{item.title}</span>
                          <CheckCircleIcon className="h-3.5 w-3.5 text-[#477894]" />
                        </p>
                        <p className={`text-[11px] mt-0.5 ${muted}`}>
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-current/10 flex flex-wrap items-center justify-between gap-3">
              <p className="font-editorial text-base italic">
                &ldquo;Not a chatbot you command. A legal brain that
                anticipates.&rdquo;
              </p>
              <div className="flex items-center gap-2.5">
                <Link
                  href="/workspace"
                  className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                    isDark
                      ? "border-white/20 hover:bg-white/10"
                      : "border-black/15 bg-white hover:bg-black/5"
                  }`}
                >
                  Open Workspace
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
