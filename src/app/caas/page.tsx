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
import {
  getSavedAudioLanguage,
  speakTransliterated,
  stopLocalizedAudio,
  useAudioLanguage,
} from "@/lib/transliteration";
import JaybeeOrb from "@/components/caas/JaybeeOrb";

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
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [hasExplainedPlan, setHasExplainedPlan] = useState(false);
  const [awaitingQueryEnd, setAwaitingQueryEnd] = useState(false);
  const [liveCaption, setLiveCaption] = useState("");
  const [heardText, setHeardText] = useState("");
  const [micLevel, setMicLevel] = useState(0);
  const callAudioRef = useRef<HTMLAudioElement | null>(null);
  const voiceSessionIdRef = useRef<string | null>(null);
  const handleVoiceResponseRef = useRef<(spoken: string) => void>(() => {});
  const callStageRef = useRef(callStage);
  const isMicMutedRef = useRef(isMicMuted);
  callStageRef.current = callStage;
  isMicMutedRef.current = isMicMuted;

  const audioLang = useAudioLanguage();
  const speechLangMap: Record<string, string> = {
    en: "en-IN",
    ta: "ta-IN",
    hi: "hi-IN",
    kn: "kn-IN",
    te: "te-IN",
  };
  const currentSpeechLang = speechLangMap[audioLang] || "en-IN";

  const {
    isListening,
    supported: micSupported,
    startListening,
    toggleListening,
    stopListening,
  } = useVoiceInput(
    (interim) => setHeardText(interim),
    (finalText) => {
      setHeardText("");
      handleVoiceResponseRef.current(finalText);
    },
    1100,
    currentSpeechLang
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

  // Live microphone volume meter so small waves radiate from mic when user speaks
  useEffect(() => {
    if (
      callMode !== "Internet Call" ||
      callStage !== "active" ||
      isMicMuted ||
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia
    ) {
      setMicLevel(0);
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let stream: MediaStream | null = null;
    let audioCtx: AudioContext | null = null;

    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((mediaStream) => {
        if (cancelled) {
          mediaStream.getTracks().forEach((t) => t.stop());
          return;
        }
        stream = mediaStream;
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        audioCtx = new AudioCtx();
        const source = audioCtx.createMediaStreamSource(mediaStream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);

        const data = new Uint8Array(analyser.frequencyBinCount);
        const tick = () => {
          if (cancelled) return;
          analyser.getByteFrequencyData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i++) {
            sum += data[i];
          }
          const avg = sum / data.length / 255;
          setMicLevel((prev) => prev * 0.65 + avg * 0.35);
          rafId = requestAnimationFrame(tick);
        };
        tick();
      })
      .catch(() => {
        if (!cancelled) setMicLevel(0);
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      setMicLevel(0);
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
      if (audioCtx) {
        audioCtx.close().catch(() => {});
      }
    };
  }, [callMode, callStage, isMicMuted]);

  const playCaasAudio = useCallback(
    (src: string, onEnded?: () => void, resumeListeningAfter = true) => {
      // Pause mic recognition while Jaybee speaks so it doesn't hear itself
      stopListening();
      if (callAudioRef.current) {
        callAudioRef.current.pause();
      }

      const handleFinish = () => {
        setIsSpeaking(false);
        onEnded?.();
        if (
          resumeListeningAfter &&
          callStageRef.current === "active" &&
          !isMicMutedRef.current
        ) {
          startListening();
        }
      };

      const audioLang = getSavedAudioLanguage();
      if (audioLang !== "en" && src.startsWith("/audio/")) {
        setIsSpeaking(true);
        speakTransliterated(src, audioLang, handleFinish);
        return;
      }
      const audio = new Audio(src);
      callAudioRef.current = audio;
      setIsSpeaking(true);
      audio.onended = handleFinish;
      audio.onerror = handleFinish;
      audio.play().catch(() => {
        setTimeout(handleFinish, 1800);
      });
    },
    [startListening, stopListening]
  );

  const startInternetCall = async () => {
    setCallMode("Internet Call");
    setCallStage("active");
    callStageRef.current = "active";
    setCallSeconds(0);
    setIsMicMuted(false);
    isMicMutedRef.current = false;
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
    stopLocalizedAudio();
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
        /\b(no|nope|nothing|none|that's all|thats all|all good|bye|goodbye|cut|end call|hang up|thank you bye)\b/i.test(
          lower
        ) && (awaitingQueryEnd || /\b(bye|goodbye|end call|hang up)\b/i.test(lower));

      const isCaasAsk =
        /\b(caas|c a a s|cars|cost|calls|call|case|calling|service|this plan|the plan|plan|plans|this feature|feature|features|pricing|price|details|explain|walk me through|tell me|how does|how it works|what is|pro|enterprise)\b/i.test(
          lower
        ) ||
        (!hasExplainedPlan &&
          /\b(yes|yeah|yep|sure|okay|ok|please|go ahead)\b/i.test(lower));

      const isPositive =
        hasExplainedPlan &&
        !isNoQueries &&
        !isCaasAsk &&
        /\b(super|awesome|great|nice|good|love|need this|want this|for sure|perfect|amazing|cool|yes|yeah|ok|okay|helpful|thanks|thank you)\b/i.test(
          lower
        );

      if (isNoQueries) {
        setLiveCaption(
          "Thank you for calling AdvocatePro. Have a great day in court!"
        );
        playCaasAudio(
          "/audio/caas/goodbye.mp3",
          () => {
            callStageRef.current = "ended";
            setCallStage("ended");
          },
          false
        );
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

      // Any other input -> redirect to CAAS and keep listening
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
      <div className="relative z-40 mx-auto w-full max-w-6xl mb-6 sm:mb-10">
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

        {/* Glowing Blue-Orb Phone-Call UI for Internet Call (No Chat Feature, GMeet Mic Mute/Unmute) */}
        <AnimatePresence>
          {callMode === "Internet Call" && (
            <motion.section
              key="internet-call-phone"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="mt-12 mx-auto max-w-lg"
            >
              <div
                className="relative overflow-hidden rounded-[32px] border border-[#3b82f6]/25 px-8 py-10 text-center text-white shadow-[0_28px_80px_rgba(5,10,30,0.75)]"
                style={{
                  background:
                    "radial-gradient(ellipse at bottom, #1b38a8 0%, #091028 48%, #04060d 100%)",
                }}
              >
                {/* Call Status & Timer */}
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#93c5fd]/85">
                  AdvocatePro &middot; Internet Call &middot;{" "}
                  <span className="font-mono">
                    {callStage === "active"
                      ? formatDuration(callSeconds)
                      : `Ended ${formatDuration(callSeconds)}`}
                  </span>
                </p>

                {/* 3D Luminous Wave-Ribbon Jaybee Orb */}
                <div className="my-4 flex items-center justify-center">
                  <JaybeeOrb size={180} interactive />
                </div>

                {/* Call State Title (No STT / Texting Captions) */}
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {callStage === "ended"
                    ? "Call Ended"
                    : isMicMuted
                      ? "Mic Muted"
                      : isSpeaking
                        ? "Speaking..."
                        : isListening
                          ? "Listening..."
                          : "Connected"}
                </h2>

                {/* Google Meet-style Mic Mute/Unmute & End Call Controls */}
                {callStage === "active" ? (
                  <div className="mt-8 flex items-center justify-center gap-5">
                    <div className="relative flex items-center justify-center">
                      {/* Small sound waves radiating outward from the mic when speaking */}
                      {!isMicMuted && (micLevel > 0.035 || Boolean(heardText)) && (
                        <>
                          <motion.span
                            key="wave-1"
                            initial={{ scale: 1, opacity: 0.75 }}
                            animate={{
                              scale: 1.45 + Math.min(micLevel * 1.4, 0.55),
                              opacity: 0,
                            }}
                            transition={{
                              duration: 0.9,
                              repeat: Infinity,
                              ease: "easeOut",
                            }}
                            className="pointer-events-none absolute inset-0 rounded-full border border-[#60a5fa]"
                          />
                          <motion.span
                            key="wave-2"
                            initial={{ scale: 1, opacity: 0.6 }}
                            animate={{
                              scale: 1.7 + Math.min(micLevel * 1.8, 0.7),
                              opacity: 0,
                            }}
                            transition={{
                              duration: 0.9,
                              repeat: Infinity,
                              delay: 0.3,
                              ease: "easeOut",
                            }}
                            className="pointer-events-none absolute inset-0 rounded-full border border-[#93c5fd]/75"
                          />
                          <motion.span
                            key="wave-3"
                            initial={{ scale: 1, opacity: 0.45 }}
                            animate={{
                              scale: 1.95 + Math.min(micLevel * 2.1, 0.85),
                              opacity: 0,
                            }}
                            transition={{
                              duration: 0.9,
                              repeat: Infinity,
                              delay: 0.6,
                              ease: "easeOut",
                            }}
                            className="pointer-events-none absolute inset-0 rounded-full border border-[#bfdbfe]/55"
                          />
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          if (isMicMuted) {
                            isMicMutedRef.current = false;
                            setIsMicMuted(false);
                            if (micSupported && !isListening && !isSpeaking) {
                              startListening();
                            }
                          } else {
                            isMicMutedRef.current = true;
                            setIsMicMuted(true);
                            if (isListening) stopListening();
                          }
                        }}
                        aria-label={isMicMuted ? "Unmute mic" : "Mute mic"}
                        title={isMicMuted ? "Unmute mic" : "Mute mic"}
                        className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full transition-all cursor-pointer ${
                          isMicMuted
                            ? "bg-[#ea4335] text-white shadow-[0_0_24px_rgba(234,67,53,0.45)] hover:bg-[#d93025]"
                            : isListening
                              ? "bg-white/20 text-white ring-2 ring-[#60a5fa] shadow-[0_0_24px_rgba(59,130,246,0.45)]"
                              : "bg-white/12 text-white hover:bg-white/20 border border-white/15"
                        }`}
                      >
                        {isMicMuted ? (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-6 w-6"
                          >
                            <line x1="2" y1="2" x2="22" y2="22" />
                            <path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2" />
                            <path d="M5 10v2a7 7 0 0 0 12 5" />
                            <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" />
                            <path d="M9 9v3a3 3 0 0 0 5.12 2.12" />
                            <line x1="12" y1="19" x2="12" y2="22" />
                          </svg>
                        ) : (
                          <MicrophoneIcon className="h-6 w-6" />
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={endCall}
                      aria-label="End Call"
                      title="End Call"
                      className="flex h-14 w-16 items-center justify-center rounded-full bg-[#ea4335] text-white hover:bg-[#d93025] transition-colors cursor-pointer shadow-[0_0_24px_rgba(234,67,53,0.45)]"
                    >
                      <PhoneXMarkIcon className="h-6 w-6" />
                    </button>
                  </div>
                ) : (
                  <div className="mt-8 flex items-center justify-center gap-3">
                    <Link
                      href="/pricing"
                      className="rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] px-5 py-2.5 text-xs font-semibold text-white transition-colors"
                    >
                      View Pricing
                    </Link>
                    <button
                      type="button"
                      onClick={startInternetCall}
                      className="rounded-xl bg-white/12 hover:bg-white/20 px-5 py-2.5 text-xs font-medium text-white transition-colors cursor-pointer"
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
