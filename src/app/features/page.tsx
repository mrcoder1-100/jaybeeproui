"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { RopeThemeToggle } from "@/components/shared/RopeThemeToggle";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { PageSideImages } from "@/components/shared/PageSideImages";
import {
  getSavedAudioLanguage,
  speakTransliterated,
  stopLocalizedAudio,
  tr,
  useAppLanguage,
} from "@/lib/transliteration";
import {
  ArrowLeftIcon,
  ArrowPathIcon,
  PauseIcon,
  PlayIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  SparklesIcon,
  PhoneArrowUpRightIcon,
  ChatBubbleLeftRightIcon,
  BuildingLibraryIcon,
  CpuChipIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";

interface FeatureItem {
  id: string;
  agent: string;
  title: string;
  spokenText: string;
  highlights: string[];
  audioSrc: string;
  gridClass: string;
  icon: typeof SparklesIcon;
}

const FEATURES: FeatureItem[] = [
  {
    id: "proactive",
    agent: "01 · Proactive AI",
    title: "Proactive Intelligence",
    spokenText:
      "First, I am proactive — upload a document once, and I anticipate your next legal step and prepare everything automatically.",
    highlights: [
      "Mail, summary, risks & tasks prepared automatically",
      "No repeated prompting like a normal chatbot",
    ],
    audioSrc: "/audio/features/f1.mp3",
    gridClass: "md:col-span-3", // Row 1 Left (Big)
    icon: SparklesIcon,
  },
  {
    id: "caas",
    agent: "02 · Voice System",
    title: "Call Answering As A Service",
    spokenText:
      "Second, Call Answering as a Service. When you are busy in court, I answer your client calls and capture case context effortlessly.",
    highlights: [
      "Never miss client calls during hearings",
      "Instant call summary synced to your desk",
    ],
    audioSrc: "/audio/features/f2.mp3",
    gridClass: "md:col-span-3", // Row 1 Right (Big)
    icon: PhoneArrowUpRightIcon,
  },
  {
    id: "whatsapp",
    agent: "03 · Anywhere Access",
    title: "Operate Through WhatsApp",
    spokenText:
      "Third, WhatsApp. Operate AdvocatePro even through WhatsApp — send documents, check status, and command me on the go.",
    highlights: [
      "Command JAYBEE directly from WhatsApp",
      "Synced seamlessly with your Workspace",
    ],
    audioSrc: "/audio/features/f3.mp3",
    gridClass: "md:col-span-2", // Row 2 Left
    icon: ChatBubbleLeftRightIcon,
  },
  {
    id: "courts",
    agent: "04 · Live Courts",
    title: "Case Intelligence With Court Display Boards",
    spokenText:
      "Fourth, Case Intelligence with live court display boards. I track running item numbers in real time and alert you before your matter is called.",
    highlights: [
      "Real-time court hall item tracking & early alerts",
      "Linked directly inside your AI Workspace",
    ],
    audioSrc: "/audio/features/f4.mp3",
    gridClass: "md:col-span-2", // Row 2 Center
    icon: BuildingLibraryIcon,
  },
  {
    id: "super",
    agent: "05 · Native Intelligence",
    title: "Not Normal AI — Native Intelligence",
    spokenText:
      "And I am not just a normal AI — I am native intelligence. So of course, I handle document analysis, summaries, mail drafts, filing organization, and checklists too.",
    highlights: [
      "Clause-by-clause risk analysis & executive briefs",
      "Client mail drafts, legal vault & action checklists",
    ],
    audioSrc: "/audio/features/f5.mp3",
    gridClass: "md:col-span-2", // Row 2 Right
    icon: CpuChipIcon,
  },
];

function VoiceWave({ active, isDark }: { active: boolean; isDark: boolean }) {
  return (
    <div className="flex items-center gap-0.5 h-4" aria-hidden="true">
      {[0.6, 1, 0.75, 0.9, 0.55].map((h, i) => (
        <motion.span
          key={i}
          animate={active ? { scaleY: [0.35, h, 0.35] } : { scaleY: 0.35 }}
          transition={{
            duration: 0.65,
            repeat: active ? Infinity : 0,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
          className={`w-[2.5px] h-4 rounded-full origin-center ${
            isDark ? "bg-[#7fb8db]" : "bg-[#12202b]"
          }`}
        />
      ))}
    </div>
  );
}

function FeatureVisual({
  featureId,
  isDark,
}: {
  featureId: string;
  isDark: boolean;
}) {
  const border = isDark ? "border-white/15" : "border-black/10";
  const subtle = isDark ? "bg-white/[0.04]" : "bg-white/60";

  if (featureId === "proactive") {
    return (
      <div className={`rounded-2xl border p-4 ${border} ${subtle}`}>
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          {["Mail Draft", "Exec Summary", "Risk Flags", "Action Tasks"].map(
            (item) => (
              <div
                key={item}
                className={`rounded-lg border px-2.5 py-2 flex items-center justify-between ${border} ${
                  isDark ? "bg-black/25" : "bg-white"
                }`}
              >
                <span className="font-medium">{item}</span>
                <CheckIcon className="h-3.5 w-3.5 text-[#12202b]" />
              </div>
            )
          )}
        </div>
      </div>
    );
  }

  if (featureId === "caas") {
    return (
      <div className={`rounded-2xl border p-4 space-y-2 ${border} ${subtle}`}>
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold opacity-70">CAAS · Live Call</span>
          <span className="rounded-full bg-[#12202b] text-white px-2 py-0.5 text-[10px] font-semibold">
            Active
          </span>
        </div>
        <p className="text-xs opacity-85">
          &ldquo;Advocate is in Court Hall 14. Inquiry logged &amp; callback
          scheduled.&rdquo;
        </p>
      </div>
    );
  }

  if (featureId === "whatsapp") {
    return (
      <div className={`rounded-2xl border p-4 space-y-2 text-[11px] ${border} ${subtle}`}>
        <div
          className={`rounded-lg border px-3 py-1.5 ${border} ${
            isDark ? "bg-black/25" : "bg-white"
          }`}
        >
          You: &ldquo;Upload Lease.pdf &amp; check status&rdquo;
        </div>
        <div className="rounded-lg bg-[#12202b] text-white px-3 py-1.5">
          JAYBEE: &ldquo;Synced to Workspace &middot; Hall 14, Item #18&rdquo;
        </div>
      </div>
    );
  }

  if (featureId === "courts") {
    return (
      <div className={`rounded-2xl border p-4 space-y-2 text-[11px] ${border} ${subtle}`}>
        <div className="flex items-center justify-between">
          <span className="font-semibold opacity-70">Live Court Board</span>
          <span className="font-mono font-semibold text-[#12202b]">LIVE</span>
        </div>
        <div
          className={`rounded-lg border px-3 py-2 flex items-center justify-between ${border} ${
            isDark ? "bg-black/25" : "bg-white"
          }`}
        >
          <span>High Court · Hall 14</span>
          <span className="font-mono">Running #16 · Yours #18</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl border p-4 space-y-1.5 text-[11px] ${border} ${subtle}`}>
      {[
        "Clause-by-clause Document Analysis",
        "Executive Summaries & Client Mail Drafts",
        "Legal Vault & Advocate Action Checklists",
      ].map((task) => (
        <div
          key={task}
          className={`rounded-lg border px-3 py-1.5 flex items-center justify-between ${border} ${
            isDark ? "bg-black/25" : "bg-white"
          }`}
        >
          <span>{task}</span>
          <CheckIcon className="h-3.5 w-3.5 text-[#12202b] shrink-0" />
        </div>
      ))}
    </div>
  );
}

export default function FeaturesPage() {
  const lang = useAppLanguage();
  const [isDark, setIsDark] = useState(false);
  // -1 = Intro ("Let's have a look at my features.")
  // 0..4 = Feature currently zoomed in center
  // 5 = All 5 features docked in final grid
  const [stage, setStage] = useState<number>(FEATURES.length);
  const [ready, setReady] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [runId, setRunId] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);

    const isTourActive =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("advocatepro-tour-active") === "1";

    const seen =
      typeof window !== "undefined" &&
      Boolean(
        (window as unknown as { __advocateproFeaturesSeen?: boolean })
          .__advocateproFeaturesSeen
      );
    if (isTourActive || seen) {
      setStage(FEATURES.length);
    } else {
      setStage(-1);
    }
    setReady(true);
  }, []);

  const stopAudio = useCallback(() => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      audioRef.current = null;
    }
    setIsSpeaking(false);
    setIsPaused(false);
  }, []);

  const togglePause = () => {
    if (isPaused) {
      setIsPaused(false);
      if (audioRef.current) {
        audioRef.current
          .play()
          .then(() => setIsSpeaking(true))
          .catch(() => {});
      }
    } else {
      setIsPaused(true);
      audioRef.current?.pause();
      setIsSpeaking(false);
    }
  };

  // Drive audio + stage progression for intro (-1) and features (0..4)
  useEffect(() => {
    if (!ready) return;

    if (stage >= FEATURES.length) {
      if (typeof window !== "undefined") {
        (
          window as unknown as { __advocateproFeaturesSeen?: boolean }
        ).__advocateproFeaturesSeen = true;
      }
      setIsSpeaking(false);
      return;
    }

    if (stage < -1) {
      return;
    }

    let cancelled = false;
    const src =
      stage === -1
        ? "/audio/features/intro.mp3"
        : FEATURES[stage].audioSrc;
    const fallbackMs = stage === -1 ? 2800 : 5200;

    if (!voiceEnabled) {
      const timer = setTimeout(() => {
        if (!cancelled) setStage((s) => s + 1);
      }, fallbackMs);
      fallbackTimerRef.current = timer;
      return () => {
        cancelled = true;
        clearTimeout(timer);
      };
    }

    const audioLang = getSavedAudioLanguage();
    if (audioLang !== "en") {
      setIsSpeaking(true);
      speakTransliterated(src, audioLang, () => {
        if (cancelled) return;
        setIsSpeaking(false);
        setStage((s) => s + 1);
      });
      return () => {
        cancelled = true;
        stopLocalizedAudio();
      };
    }

    const audio = new Audio(src);
    audioRef.current = audio;

    audio.onended = () => {
      if (cancelled) return;
      setIsSpeaking(false);
      setStage((s) => s + 1);
    };

    audio
      .play()
      .then(() => {
        if (cancelled) {
          audio.pause();
          return;
        }
        setIsSpeaking(true);
      })
      .catch(() => {
        if (cancelled) return;
        setIsSpeaking(false);
        const timer = setTimeout(() => {
          if (!cancelled) setStage((s) => s + 1);
        }, fallbackMs);
        fallbackTimerRef.current = timer;
      });

    return () => {
      cancelled = true;
      audio.onended = null;
      audio.pause();
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      setIsSpeaking(false);
    };
  }, [ready, stage, voiceEnabled, runId]);

  const handleReplay = () => {
    stopAudio();
    setStage(-1);
    setRunId((r) => r + 1);
  };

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

  const activeFeature =
    stage >= 0 && stage < FEATURES.length ? FEATURES[stage] : null;

  return (
    <main
      className={`relative min-h-screen w-full flex flex-col overflow-hidden px-4 sm:px-6 py-5 sm:py-6 transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <PageSideImages
        isDark={isDark}
        leftSrc="/images/sides/legal-library.jpg"
        leftAlt="Legal Knowledge Library"
        rightSrc="/images/capabilities/proactive-brain.jpg"
        rightAlt="AI Legal Platform"
      />
      {/* Top Bar: Minimal during explanation, Floating Pill Navbar once JAYBEE finishes */}
      {stage >= FEATURES.length ? (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-40 mx-auto w-full max-w-6xl space-y-3"
        >
          <AppNavbar
            isDark={isDark}
            onToggleTheme={handleToggleTheme}
            onNavigate={stopAudio}
          />
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleReplay}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                isDark
                  ? "border-white/15 bg-[#13222e]/80 backdrop-blur-xl hover:bg-white/10"
                  : "border-black/15 bg-white/95 backdrop-blur-xl hover:bg-black/5"
              }`}
            >
              <ArrowPathIcon className="h-3.5 w-3.5" />
              <span>{tr("Replay Tour", lang)}</span>
            </button>

            <button
              type="button"
              onClick={() => setVoiceEnabled((v) => !v)}
              aria-label={voiceEnabled ? "Mute JAYBEE" : "Unmute JAYBEE"}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border cursor-pointer transition-colors ${
                isDark
                  ? "border-white/15 bg-[#13222e]/80 backdrop-blur-xl hover:bg-white/10"
                  : "border-black/15 bg-white/95 backdrop-blur-xl hover:bg-black/5"
              }`}
            >
              {voiceEnabled ? (
                <SpeakerWaveIcon className="h-4 w-4" />
              ) : (
                <SpeakerXMarkIcon className="h-4 w-4 opacity-50" />
              )}
            </button>
          </div>
        </motion.div>
      ) : (
        <header className="relative z-40 mx-auto w-full max-w-6xl flex items-center justify-between">
          <Link
            href="/#home-section"
            onClick={stopAudio}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
              isDark
                ? "border-white/15 bg-[#13222e]/80 backdrop-blur-xl hover:bg-white/10"
                : "border-black/15 bg-white/95 backdrop-blur-xl hover:bg-black/5"
            }`}
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>{tr("Back", lang)}</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={togglePause}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                isDark
                  ? "border-[#5c92b3]/50 bg-[#5c92b3]/20 text-[#7fb8db] hover:bg-[#5c92b3]/30"
                  : "border-[#477894]/30 bg-[#477894]/10 text-[#12202b] hover:bg-[#477894]/20"
              }`}
            >
              {isPaused ? (
                <>
                  <PlayIcon className="h-3.5 w-3.5" />
                  <span>{tr("Resume", lang)}</span>
                </>
              ) : (
                <>
                  <PauseIcon className="h-3.5 w-3.5" />
                  <span>{tr("Pause", lang)}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReplay}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium cursor-pointer transition-colors ${
                isDark
                  ? "border-white/15 bg-[#13222e]/80 backdrop-blur-xl hover:bg-white/10"
                  : "border-black/15 bg-white/95 backdrop-blur-xl hover:bg-black/5"
              }`}
            >
              <ArrowPathIcon className="h-3.5 w-3.5" />
              <span>{tr("Replay", lang)}</span>
            </button>

            <button
              type="button"
              onClick={() => setVoiceEnabled((v) => !v)}
              aria-label={voiceEnabled ? "Mute JAYBEE" : "Unmute JAYBEE"}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border cursor-pointer transition-colors ${
                isDark
                  ? "border-white/15 bg-[#13222e]/80 backdrop-blur-xl hover:bg-white/10"
                  : "border-black/15 bg-white/95 backdrop-blur-xl hover:bg-black/5"
              }`}
            >
              {voiceEnabled ? (
                <SpeakerWaveIcon className="h-4 w-4" />
              ) : (
                <SpeakerXMarkIcon className="h-4 w-4 opacity-50" />
              )}
            </button>

            <div className="relative h-8 w-10 flex items-center justify-center">
              <RopeThemeToggle isDark={isDark} onToggle={handleToggleTheme} />
            </div>
          </div>
        </header>
      )}

      {/* Plain Screen Stage */}
      {ready && (
        <LayoutGroup>
        <div className="relative flex-1 mx-auto w-full max-w-7xl flex flex-col justify-center py-8">
          {/* STAGE -1: Plain Screen Intro Text Only ("Let's have a look at my features.") */}
          <AnimatePresence>
            {stage === -1 && (
              <motion.div
                key="intro-text"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.55 }}
                className="fixed inset-0 z-20 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
              >
                <p className="font-editorial text-4xl sm:text-6xl font-normal tracking-tight">
                  &ldquo;{tr("Let's have a look at my features.", lang)}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-2 text-xs uppercase tracking-[0.2em] opacity-60">
                  <VoiceWave active={isSpeaking} isDark={isDark} />
                  <span>JAYBEE</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* DOCKED GRID: 2 Big on Top (Proactive, CAAS) + 3 on Bottom (WhatsApp, Courts, Super AI) */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {FEATURES.map((feature, idx) => {
              const isDocked = idx < stage;
              const Icon = feature.icon;
              const isTopTwo =
                feature.id === "proactive" || feature.id === "caas";
              if (!isDocked) {
                return (
                  <div
                    key={feature.id}
                    className={`${feature.gridClass} ${
                      isTopTwo ? "min-h-[290px]" : "min-h-[260px]"
                    }`}
                  />
                );
              }
              return (
                <motion.div
                  key={feature.id}
                  layoutId={`feature-card-${feature.id}`}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => {
                    stopAudio();
                    setStage(idx);
                  }}
                  className={`${feature.gridClass} rounded-3xl border ${
                    isTopTwo
                      ? "p-7 sm:p-8 min-h-[290px]"
                      : "p-6 min-h-[260px]"
                  } flex flex-col justify-between cursor-pointer transition-colors hover:border-[#12202b] ${surface}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`flex items-center justify-center rounded-xl bg-[#12202b] text-white ${
                          isTopTwo ? "h-10 w-10" : "h-9 w-9"
                        }`}
                      >
                        <Icon className={isTopTwo ? "h-5 w-5" : "h-4 w-4"} />
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-55">
                        {tr(feature.agent, lang)}
                      </span>
                    </div>
                    <h2
                      className={`font-semibold tracking-tight ${
                        isTopTwo ? "text-lg" : "text-base"
                      }`}
                    >
                      {tr(feature.title, lang)}
                    </h2>
                    <ul
                      className={`mt-3 space-y-2 ${
                        isTopTwo ? "text-[13px]" : "text-xs"
                      } ${muted}`}
                    >
                      {feature.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <CheckIcon className="h-4 w-4 text-[#12202b] shrink-0 mt-0.5" />
                          <span>{tr(h, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={isTopTwo ? "mt-6" : "mt-4"}>
                    <FeatureVisual featureId={feature.id} isDark={isDark} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* ZOOMED ACTIVE FEATURE OVERLAY */}
          <AnimatePresence>
            {activeFeature && (
              <div className="fixed inset-0 z-30 flex items-center justify-center p-6 pointer-events-none">
                <motion.div
                  key={activeFeature.id}
                  layoutId={`feature-card-${activeFeature.id}`}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className={`pointer-events-auto w-full max-w-3xl rounded-3xl border p-8 sm:p-10 shadow-2xl ${surface}`}
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#12202b] text-white">
                        <activeFeature.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] opacity-60 block">
                          {tr(activeFeature.agent, lang)}
                        </span>
                        <h2 className="font-editorial text-2xl sm:text-3xl font-normal">
                          {tr(activeFeature.title, lang)}
                        </h2>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <VoiceWave active={isSpeaking} isDark={isDark} />
                      <button
                        type="button"
                        onClick={() => {
                          stopAudio();
                          setStage((s) => s + 1);
                        }}
                        className="rounded-xl bg-[#12202b] hover:bg-[#38627a] text-white px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
                      >
                        {tr("Next", lang)} &rarr;
                      </button>
                    </div>
                  </div>

                  <p className="font-editorial text-lg sm:text-xl leading-relaxed opacity-90 mb-6">
                    &ldquo;{tr(activeFeature.spokenText, lang)}&rdquo;
                  </p>

                  <FeatureVisual
                    featureId={activeFeature.id}
                    isDark={isDark}
                  />
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
        </LayoutGroup>
      )}
    </main>
  );
}
