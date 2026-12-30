"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeftIcon,
  PhoneIcon,
  GlobeAltIcon,
  CheckCircleIcon,
  SparklesIcon,
  MicrophoneIcon,
  PhoneXMarkIcon,
  SpeakerWaveIcon,
  PhoneArrowDownLeftIcon,
  UserPlusIcon,
} from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { PageSideImages } from "@/components/shared/PageSideImages";
import { useVoiceInput } from "@/hooks/useVoiceInput";
import {
  endVoiceAgentSession,
  isVoiceAgentConfigured,
  sendVoiceAgentMessage,
  startVoiceAgentSession,
} from "@/lib/voiceAgentApi";

const SIMULATED_TRANSCRIPT = [
  {
    speaker: "Caller",
    text: "Hello, is Advocate Sam available? I received a legal notice today and need urgent advice.",
  },
  {
    speaker: "JAYBEE (CAAS)",
    text: "Good afternoon! Advocate Sam is currently arguing a matter in court. I'm Jaybee, his AI legal assistant—I can log your case details right now and schedule a priority callback.",
  },
  {
    speaker: "Caller",
    text: "Yes please, it's regarding a commercial lease termination notice from ABC Corp.",
  },
  {
    speaker: "JAYBEE (CAAS)",
    text: "Noted. I've flagged this as Urgent under Commercial Notices and sent you a WhatsApp upload link for the notice. Advocate Sam will review it right after his hearing.",
  },
];

type CallStage = "idle" | "active" | "ended";

export default function CaasPage() {
  const [isDark, setIsDark] = useState(false);
  const [callMode, setCallMode] = useState<"Normal Call" | "Internet Call" | null>(
    null
  );
  const [visibleLines, setVisibleLines] = useState(0);

  // Pure Phone-Call UI state for Internet Call
  const [callStage, setCallStage] = useState<CallStage>("idle");
  const [callSeconds, setCallSeconds] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [hasExplainedPlan, setHasExplainedPlan] = useState(false);
  const [awaitingQueryEnd, setAwaitingQueryEnd] = useState(false);
  const [liveCaption, setLiveCaption] = useState("");
  const [heardText, setHeardText] = useState("");
  const callAudioRef = useRef<HTMLAudioElement | null>(null);
  const voiceSessionIdRef = useRef<string | null>(null);
  const handleVoiceResponseRef = useRef<(spoken: string) => void>(() => {});

  const {
    isListening,
    supported: micSupported,
    toggleListening,
    stopListening,
  } = useVoiceInput(
    (interim) => setHeardText(interim),
    (finalText) => {
      setHeardText("");
      handleVoiceResponseRef.current(finalText);
    }
  );

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  // Normal Call simulation timer
  useEffect(() => {
    if (callMode !== "Normal Call") return;
    setVisibleLines(1);
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setVisibleLines(2), 1400),
      setTimeout(() => setVisibleLines(3), 2900),
      setTimeout(() => setVisibleLines(4), 4300),
    ];
    return () => timers.forEach(clearTimeout);
  }, [callMode]);

  // Live call timer
  useEffect(() => {
    if (callStage !== "active") return;
    const interval = setInterval(() => {
      setCallSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [callStage]);

  useEffect(() => {
    return () => {
      callAudioRef.current?.pause();
    };
  }, []);

  const playCaasAudio = useCallback((src: string, onEnded?: () => void) => {
    if (callAudioRef.current) {
      callAudioRef.current.pause();
    }
    const audio = new Audio(src);
    callAudioRef.current = audio;
    setIsSpeaking(true);
    audio.onended = () => {
      setIsSpeaking(false);
      onEnded?.();
    };
    audio.onerror = () => {
      setIsSpeaking(false);
      onEnded?.();
    };
    audio.play().catch(() => {
      setIsSpeaking(false);
      if (onEnded) setTimeout(onEnded, 2200);
    });
  }, []);

  const startInternetCall = async () => {
    setCallMode("Internet Call");
    setCallStage("active");
    setCallSeconds(0);
    setHasExplainedPlan(false);
    setAwaitingQueryEnd(false);
    setHeardText("");
    voiceSessionIdRef.current = null;

    if (isVoiceAgentConfigured()) {
      setLiveCaption("Connecting to JAYBEE Voice Agent...");
      try {
        const session = await startVoiceAgentSession({
          source: "caas-internet-call",
        });
        if (session?.sessionId) {
          voiceSessionIdRef.current = session.sessionId;
          setLiveCaption(
            session.replyText || "Hi, I am Jaybee. How can I help you today?"
          );
          if (session.audioUrl) {
            playCaasAudio(session.audioUrl);
            return;
          }
        }
      } catch {
        // Fall back to built-in greeting if the external voice endpoint is unreachable
      }
    }

    setLiveCaption("Hi, I am Jaybee. How can I help you today?");
    playCaasAudio("/audio/caas/greeting.mp3");
  };

  const endCall = useCallback(() => {
    stopListening();
    callAudioRef.current?.pause();
    if (voiceSessionIdRef.current) {
      void endVoiceAgentSession(voiceSessionIdRef.current);
      voiceSessionIdRef.current = null;
    }
    setIsSpeaking(false);
    setCallStage("ended");
  }, [stopListening]);

  const handleVoiceResponse = useCallback(
    async (raw: string) => {
      if (!raw || callStage !== "active") return;

      if (voiceSessionIdRef.current) {
        try {
          const turn = await sendVoiceAgentMessage({
            sessionId: voiceSessionIdRef.current,
            transcript: raw,
          });
          if (turn) {
            setLiveCaption(turn.replyText);
            if (turn.audioUrl) {
              playCaasAudio(turn.audioUrl, () => {
                if (turn.shouldEnd) {
                  setCallStage("ended");
                }
              });
            } else if (turn.shouldEnd) {
              setCallStage("ended");
            }
            return;
          }
        } catch {
          // Fall back to built-in CAAS responses if the remote turn fails
        }
      }

      const lower = raw.toLowerCase();

      const isNoQueries =
        awaitingQueryEnd &&
        /\b(no|nope|nothing|none|that's all|thats all|all good|bye|cut|end)\b/i.test(
          lower
        );

      const isCaasAsk =
        /\b(caas|calling as a service|this plan|the plan|this feature|pricing|price|plan details|explain caas|explain this|about caas|about this plan|about this feature)\b/i.test(
          lower
        );

      const isPositive =
        hasExplainedPlan &&
        !isNoQueries &&
        !isCaasAsk &&
        /\b(super|awesome|great|nice|good|love|need this|want this|for sure|perfect|amazing|cool|yes|ok|okay)\b/i.test(
          lower
        );

      if (isNoQueries) {
        setLiveCaption(
          "Thank you for calling AdvocatePro. Have a great day in court!"
        );
        playCaasAudio("/audio/caas/goodbye.mp3", () => {
          setCallStage("ended");
        });
        return;
      }

      if (isCaasAsk) {
        setHasExplainedPlan(true);
        setAwaitingQueryEnd(false);
        setLiveCaption(
          "Calling As A Service handles your client calls while you're in court, logs case details, and sends WhatsApp briefs—included in Pro & Enterprise plans. What do you think?"
        );
        playCaasAudio("/audio/caas/plan.mp3");
        return;
      }

      if (isPositive) {
        setAwaitingQueryEnd(true);
        setLiveCaption(
          "Thank you! Upgrade or visit our pricing page to experience even more of Jaybee's magic. Do you have any other queries?"
        );
        playCaasAudio("/audio/caas/positive.mp3");
        return;
      }

      // Any irrelevant input (1st, 2nd, or Nth time) -> always redirect to CAAS, never auto-explain
      setLiveCaption(
        "I'm here to help you explore AdvocatePro's Calling As A Service and our pricing plans. Would you like me to walk you through how the plan works?"
      );
      playCaasAudio("/audio/caas/redirect.mp3");
    },
    [awaitingQueryEnd, callStage, hasExplainedPlan, playCaasAudio]
  );

  handleVoiceResponseRef.current = handleVoiceResponse;

  const formatDuration = (secs: number) => {
    const m = String(Math.floor(secs / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const cardBg = isDark
    ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15"
    : "bg-white/95 backdrop-blur-xl border-white/70";

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden px-4 sm:px-6 py-6 sm:py-8 flex flex-col transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <PageSideImages
        isDark={isDark}
        leftSrc="/images/capabilities/caas-voice.jpg"
        leftAlt="CAAS Chamber Voice Desk"
        rightSrc="/images/sides/chamber-desk.jpg"
        rightAlt="Advocate Chamber"
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl mb-6 sm:mb-10">
        <AppNavbar
          isDark={isDark}
          onToggleTheme={() => {
            const next = !isDark;
            setIsDark(next);
            applyTheme(next);
          }}
        />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-5xl pb-8">

        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto">
          <span
            className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-full border px-3.5 sm:px-4 py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] mb-5 sm:mb-6 ${
              isDark
                ? "border-[#477894]/50 bg-[#477894]/15 text-[#7fb8db]"
                : "border-[#12202b]/30 bg-[#12202b]/10 text-[#12202b]"
            }`}
          >
            <SparklesIcon className="h-3.5 w-3.5" />
            Never Seen Before Feature &middot; AdvocatePro USP
          </span>

          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.08]">
            Calling As A Service (CAAS)
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed opacity-80">
            While you&apos;re in court arguing a case, never miss an urgent
            client call again. We handle every incoming call with
            professionalism, capture case context in real time, and brief you
            the moment you step out.
          </p>

          <p
            className={`mt-7 font-editorial text-xl sm:text-2xl font-normal tracking-tight ${
              isDark ? "text-[#edf3f7]" : "text-[#12202b]"
            }`}
          >
            &ldquo;Don&apos;t just watch the demo videos &mdash; experience our
            CAAS feature.&rdquo;
          </p>

          {/* Experience CAAS Button (White) + Own Your Chamber Hotline Button (Black) */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={startInternetCall}
              className={`inline-flex items-center gap-2.5 rounded-2xl border px-8 py-3.5 text-sm font-semibold transition-all hover:scale-[1.02] cursor-pointer shadow-sm ${
                isDark
                  ? "border-white/20 bg-white text-[#12202b] hover:bg-white/90"
                  : "border-[#12202b]/15 bg-white/95 text-[#12202b] hover:border-[#12202b]"
              }`}
            >
              <PhoneIcon className="h-4 w-4" />
              <span>Experience CAAS</span>
            </button>

            <Link
              href="/caas/own-number"
              className={`inline-flex items-center gap-2.5 rounded-2xl px-8 py-3.5 text-sm font-semibold text-white transition-all hover:scale-[1.02] shadow-sm ${
                isDark
                  ? "bg-[#12202b] border border-white/20 hover:bg-[#1f3445]"
                  : "bg-[#12202b] hover:bg-[#38627a]"
              }`}
            >
              <UserPlusIcon className="h-4 w-4" />
              <span>Own Your Chamber Hotline</span>
            </Link>
          </div>
        </div>

        {/* Editorial 01 → 02 → 03 Flow Timeline when no call is active */}
        {!callMode && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-12 sm:mt-14 mx-auto max-w-4xl"
          >
            <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-7 sm:gap-8">
              {/* Connecting line on desktop */}
              <div
                aria-hidden="true"
                className={`hidden sm:block absolute top-5 left-[16%] right-[16%] h-px ${
                  isDark ? "bg-white/20" : "bg-[#12202b]/20"
                }`}
              />

              {[
                {
                  num: "01",
                  value: "Zero Missed Calls",
                  label: "Answered While You're in Court",
                },
                {
                  num: "02",
                  value: "Live Case Context",
                  label: "Matter & Urgency Captured",
                },
                {
                  num: "03",
                  value: "Post-Hearing Brief",
                  label: "Summary Ready When You Step Out",
                },
              ].map((stat) => (
                <div
                  key={stat.num}
                  className="relative flex sm:flex-col items-center sm:text-center gap-4 sm:gap-3"
                >
                  <div
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tracking-wider backdrop-blur-md ${
                      isDark
                        ? "border-[#7fb8db]/50 bg-[#13222e]/90 text-[#7fb8db]"
                        : "border-[#477894]/40 bg-white/90 text-[#477894] shadow-sm"
                    }`}
                  >
                    {stat.num}
                  </div>
                  <div className="text-left sm:text-center space-y-0.5">
                    <p className="font-editorial text-xl sm:text-2xl font-normal tracking-tight">
                      {stat.value}
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.14em] opacity-70">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 sm:mt-12 pt-6 border-t border-current/10 flex flex-col items-center gap-2.5 text-center">
              <PhoneArrowDownLeftIcon
                className={`h-5 w-5 opacity-75 ${
                  isDark ? "text-[#7fb8db]" : "text-[#477894]"
                }`}
              />
              <p className="font-editorial text-base sm:text-lg italic opacity-85 max-w-xl">
                &ldquo;Stay focused on the bench &mdash; JAYBEE holds the line
                for every client back at your chamber.&rdquo;
              </p>
            </div>
          </motion.div>
        )}

        {/* Normal Call Simulator */}
        <AnimatePresence>
          {callMode === "Normal Call" && (
            <motion.section
              key="normal-call"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className={`mt-12 rounded-3xl border p-6 sm:p-8 ${cardBg}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-current/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#12202b] text-white animate-pulse">
                    <PhoneIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      Normal Call Active &middot; +91 98400 XXXXX
                    </p>
                    <p className="text-xs opacity-60">
                      Status: Advocate In Court &middot; Auto-Handled by JAYBEE
                      (CAAS)
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCallMode(null);
                    setTimeout(() => setCallMode("Normal Call"), 40);
                  }}
                  className="text-xs font-semibold underline opacity-70 hover:opacity-100 cursor-pointer"
                >
                  Replay Normal Call
                </button>
              </div>

              <div className="mt-5 space-y-3">
                {SIMULATED_TRANSCRIPT.slice(0, visibleLines).map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-2xl border p-4 text-xs sm:text-sm leading-relaxed ${
                      line.speaker.startsWith("JAYBEE")
                        ? isDark
                          ? "border-[#477894]/40 bg-[#477894]/10"
                          : "border-[#12202b]/25 bg-[#12202b]/[0.06]"
                        : isDark
                          ? "border-white/15 bg-transparent"
                          : "border-white/70 bg-white"
                    }`}
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-widest opacity-60 mb-1">
                      {line.speaker}
                    </p>
                    <p>{line.text}</p>
                  </motion.div>
                ))}
              </div>

              {visibleLines >= 4 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`mt-5 rounded-xl border px-4 py-3 text-xs flex items-center gap-2 ${
                    isDark
                      ? "border-[#477894] bg-[#477894]/15 text-[#7fb8db]"
                      : "border-[#12202b]/30 bg-[#12202b]/10 text-[#12202b]"
                  }`}
                >
                  <CheckCircleIcon className="h-4 w-4 shrink-0" />
                  <span>
                    Normal Call Logged: Urgent Commercial Lease Notice &rarr;
                    WhatsApp upload link sent to caller.
                  </span>
                </motion.div>
              )}
            </motion.section>
          )}
        </AnimatePresence>

        {/* Pure Phone-Call UI for Internet Call (No Chat Bubbles, No Text Box) */}
        <AnimatePresence>
          {callMode === "Internet Call" && (
            <motion.section
              key="internet-call-phone"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="mt-12 mx-auto max-w-md"
            >
              <div
                className={`rounded-[32px] border p-8 text-center shadow-2xl ${
                  isDark
                    ? "bg-[#091118] border-white/15 text-[#edf3f7]"
                    : "bg-[#0d1720] border-white/15 text-[#dce7ee]"
                }`}
              >
                {/* Call Status & Timer */}
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7fb8db]">
                  AdvocatePro &middot; Internet Call
                </p>
                <p className="mt-1 text-xs text-white/60 font-mono">
                  {callStage === "active"
                    ? formatDuration(callSeconds)
                    : `Call Ended · ${formatDuration(callSeconds)}`}
                </p>

                {/* Animated JAYBEE Call Avatar */}
                <div className="relative mx-auto my-8 flex h-32 w-32 items-center justify-center">
                  {(isSpeaking || isListening) && callStage === "active" && (
                    <>
                      <motion.span
                        animate={{ scale: [1, 1.45], opacity: [0.5, 0] }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                        className="absolute inset-0 rounded-full border-2 border-[#7fb8db]"
                      />
                      <motion.span
                        animate={{ scale: [1, 1.7], opacity: [0.35, 0] }}
                        transition={{
                          duration: 1.4,
                          delay: 0.4,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                        className="absolute inset-0 rounded-full border border-[#477894]"
                      />
                    </>
                  )}

                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#12202b] text-2xl font-bold tracking-wider text-white shadow-lg">
                    JB
                  </div>
                </div>

                <h2 className="text-xl font-semibold text-white">JAYBEE</h2>
                <p className="text-xs text-white/55 mt-1 flex items-center justify-center gap-1.5">
                  {callStage === "ended" ? (
                    "Disconnected"
                  ) : isSpeaking ? (
                    <>
                      <SpeakerWaveIcon className="h-3.5 w-3.5 text-[#7fb8db]" />
                      <span>Speaking...</span>
                    </>
                  ) : isListening ? (
                    <span className="text-[#7fb8db]">Listening to you...</span>
                  ) : (
                    "Connected · Tap mic to speak"
                  )}
                </p>

                {/* Live Call Caption (single clean subtitle, not a chat box) */}
                <div className="mt-6 min-h-[56px] rounded-2xl bg-white/[0.06] px-4 py-3 text-xs leading-relaxed text-white/85 flex items-center justify-center">
                  <span>{heardText ? `"${heardText}"` : liveCaption}</span>
                </div>

                {/* Phone Call Controls */}
                {callStage === "active" ? (
                  <div className="mt-7 space-y-5">
                    <div className="flex items-center justify-center gap-6">
                      <button
                        type="button"
                        onClick={toggleListening}
                        disabled={!micSupported}
                        aria-label={isListening ? "Mute Mic" : "Speak"}
                        className={`flex h-14 w-14 items-center justify-center rounded-full transition-all cursor-pointer ${
                          isListening
                            ? "bg-[#12202b] text-white ring-4 ring-[#7fb8db]/35 animate-pulse"
                            : "bg-white/10 text-white hover:bg-white/20"
                        } disabled:opacity-40`}
                      >
                        <MicrophoneIcon className="h-6 w-6" />
                      </button>

                      <button
                        type="button"
                        onClick={endCall}
                        aria-label="End Call"
                        className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors cursor-pointer shadow-lg"
                      >
                        <PhoneXMarkIcon className="h-6 w-6" />
                      </button>
                    </div>

                    {/* Discreet voice test triggers for browsers without a mic */}
                    <div className="flex flex-wrap justify-center gap-1.5 pt-2">
                      {[
                        "Tell me about this plan",
                        "Oh ok super, I need this for sure",
                        "No queries",
                      ].map((phrase) => (
                        <button
                          key={phrase}
                          type="button"
                          onClick={() => handleVoiceResponse(phrase)}
                          className="rounded-full bg-white/[0.07] hover:bg-white/[0.14] px-3 py-1 text-[10px] text-white/75 transition-colors cursor-pointer"
                        >
                          {phrase}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-7 flex items-center justify-center gap-3">
                    <Link
                      href="/pricing"
                      className="rounded-xl bg-[#12202b] hover:bg-[#38627a] px-5 py-2.5 text-xs font-semibold text-white transition-colors"
                    >
                      View Pricing
                    </Link>
                    <button
                      type="button"
                      onClick={startInternetCall}
                      className="rounded-xl bg-white/10 hover:bg-white/20 px-5 py-2.5 text-xs font-medium text-white transition-colors cursor-pointer"
                    >
                      Call Again
                    </button>
                  </div>
                )}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
