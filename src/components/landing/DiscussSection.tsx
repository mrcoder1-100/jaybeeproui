"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeftIcon,
  ArrowUpTrayIcon,
  ArrowPathIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  DocumentTextIcon,
  MicrophoneIcon,
  StopIcon,
} from "@heroicons/react/24/outline";
import { WorkspaceSplit } from "@/components/workspace/WorkspaceSplit";
import { useVoiceInput } from "@/hooks/useVoiceInput";
import { saveWorkspace } from "@/lib/workspaceStore";
import { PageSideImages } from "@/components/shared/PageSideImages";
import { MicWaveformButton } from "@/components/shared/MicWaveformButton";
import {
  getSavedAppLanguage,
  getSavedAudioLanguage,
  speakTransliterated,
  stopLocalizedAudio,
  tr,
  useAppLanguage,
  useAudioLanguage,
} from "@/lib/transliteration";

const LINE_1 = "Hi, I am Jaybee. How are you?";
const LINE_2 = "Come, let's have a discussion.";
const FULL_INTRO = `${LINE_1}\n${LINE_2}`;

// Exact millisecond word cues extracted from jaybee-intro.mp3 (en-US-JennyNeural)
const WORD_CUES: { startMs: number; endMs: number; startChar: number; endChar: number }[] = [
  { startMs: 100, endMs: 475, startChar: 0, endChar: 3 },    // "Hi,"
  { startMs: 650, endMs: 763, startChar: 3, endChar: 5 },    // " I"
  { startMs: 775, endMs: 913, startChar: 5, endChar: 8 },    // " am"
  { startMs: 925, endMs: 1450, startChar: 8, endChar: 16 },  // " Jaybee."
  { startMs: 2313, endMs: 2526, startChar: 16, endChar: 20 }, // " How"
  { startMs: 2538, endMs: 2688, startChar: 20, endChar: 24 }, // " are"
  { startMs: 2700, endMs: 3063, startChar: 24, endChar: 30 }, // " you?\n"
  { startMs: 3925, endMs: 4300, startChar: 30, endChar: 35 }, // "Come,"
  { startMs: 4425, endMs: 4638, startChar: 35, endChar: 41 }, // " let's"
  { startMs: 4650, endMs: 4750, startChar: 41, endChar: 46 }, // " have"
  { startMs: 4763, endMs: 4813, startChar: 46, endChar: 48 }, // " a"
  { startMs: 4825, endMs: 5538, startChar: 48, endChar: 60 }, // " discussion."
];

function getTypedLengthAtMs(ms: number): number {
  let len = 0;
  for (const cue of WORD_CUES) {
    if (ms >= cue.endMs) {
      len = cue.endChar;
    } else if (ms >= cue.startMs) {
      const ratio = (ms - cue.startMs) / Math.max(1, cue.endMs - cue.startMs);
      len = Math.max(
        len,
        cue.startChar + Math.ceil(ratio * (cue.endChar - cue.startChar))
      );
      break;
    } else {
      break;
    }
  }
  return Math.min(FULL_INTRO.length, len);
}

interface ChatMessage {
  id: string;
  sender: "jaybee" | "user";
  text: string;
  fileName?: string;
}

interface DiscussSectionProps {
  autoStart?: boolean;
  isDark?: boolean;
  onBackToHome?: () => void;
}

export function DiscussSection({
  autoStart = false,
  isDark = false,
  onBackToHome,
}: DiscussSectionProps) {
  const appLang = useAppLanguage();
  const audioLang = useAudioLanguage();
  const displayLine1 = tr(LINE_1, appLang);
  const displayLine2 = tr(LINE_2, appLang);
  const fullIntro = `${displayLine1}\n${displayLine2}`;

  const speechLangMap: Record<string, string> = {
    en: "en-IN",
    ta: "ta-IN",
    hi: "hi-IN",
    kn: "kn-IN",
    te: "te-IN",
  };

  const [started, setStarted] = useState(autoStart);

  const [typedLength, setTypedLength] = useState(0);
  const [typingDone, setTypingDone] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [audioBlocked, setAudioBlocked] = useState(false);
  const [input, setInput] = useState("");
  const { isListening, supported: micSupported, toggleListening, stopListening } =
    useVoiceInput((text) => setInput(text), undefined, 3100, speechLangMap[audioLang] || "en-IN");
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      sender: "jaybee",
      text: "Come, let's have a discussion — share any contract, clause, or legal question on your mind.",
    },
  ]);

  const audioRef = useRef<HTMLAudioElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasStartedIntroRef = useRef(false);
  const rafRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopTimers = useCallback(() => {
    if (rafRef.current !== null) {
      clearInterval(rafRef.current);
      rafRef.current = null;
    }
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const startFallbackTyping = useCallback(
    (targetText: string = fullIntro) => {
      stopTimers();
      let pos = 0;
      const step = () => {
        pos += 1;
        setTypedLength(pos);
        if (pos < targetText.length) {
          const ch = targetText[pos - 1];
          const delay =
            ch === "\n"
              ? 340
              : ch === "?" || ch === "."
                ? 260
                : ch === ","
                  ? 170
                  : 72;
          fallbackTimerRef.current = setTimeout(step, delay);
        } else {
          setTimeout(() => setTypingDone(true), 350);
        }
      };
      step();
    },
    [fullIntro, stopTimers]
  );

  const runSyncedIntro = useCallback(() => {
    stopTimers();
    stopLocalizedAudio();
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    const activeAppLang = getSavedAppLanguage();
    const activeAudioLang = getSavedAudioLanguage();
    const activeFullIntro = `${tr(LINE_1, activeAppLang)}\n${tr(LINE_2, activeAppLang)}`;

    setStarted(true);
    setTypedLength(0);
    setTypingDone(false);
    setAudioBlocked(false);

    const isTourActive =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("advocatepro-tour-active") === "1";

    if (isTourActive) {
      setTypingDone(true);
      setTypedLength(activeFullIntro.length);
      setMessages([
        {
          id: "tour-greeting",
          sender: "jaybee",
          text: "Hi, I'm Jaybee, how can I help you? Upload any legal document and I'll handle everything.",
        },
      ]);
      return;
    }

    if (!voiceEnabled || !audio) {
      startFallbackTyping(activeFullIntro);
      return;
    }

    if (activeAudioLang !== "en") {
      startFallbackTyping(activeFullIntro);
      speakTransliterated("/audio/jaybee-intro.mp3", activeAudioLang);
      return;
    }

    audio.muted = false;
    audio.volume = 1;

    let audioPlaying = false;

    const startAudioSyncInterval = () => {
      if (rafRef.current !== null) clearInterval(rafRef.current);
      if (activeAppLang !== "en") {
        // Non-English UI text has different length than English cues; type smoothly
        startFallbackTyping(activeFullIntro);
        return;
      }
      rafRef.current = setInterval(() => {
        if (!audio || audio.ended || audio.paused) return;
        const ms = audio.currentTime * 1000;
        setTypedLength(getTypedLengthAtMs(ms));
      }, 25);
    };

    audio.onplaying = () => {
      audioPlaying = true;
      setAudioBlocked(false);
      // Cancel any fallback timer so only exact audio timestamps drive typing
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
      startAudioSyncInterval();
    };

    audio.onended = () => {
      stopTimers();
      setTypedLength(activeFullIntro.length);
      setTimeout(() => setTypingDone(true), 300);
    };

    audio.onerror = () => {
      stopTimers();
      startFallbackTyping(activeFullIntro);
    };

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        // Browser blocked autoplay on refresh/scroll; run typing & chat immediately and offer Tap to Hear
        stopTimers();
        setAudioBlocked(true);
        startFallbackTyping(activeFullIntro);
      });
    }

    // Safety net only if audio never started playing after 1200ms
    fallbackTimerRef.current = setTimeout(() => {
      if (!audioPlaying && audio.paused) {
        startFallbackTyping(activeFullIntro);
      }
    }, 1200);
  }, [voiceEnabled, startFallbackTyping, stopTimers]);

  // Listen for START button click from HomeSection
  useEffect(() => {
    const onStartEvent = () => {
      hasStartedIntroRef.current = true;
      runSyncedIntro();
    };
    window.addEventListener("jaybee-start-discuss", onStartEvent);
    return () => window.removeEventListener("jaybee-start-discuss", onStartEvent);
  }, [runSyncedIntro]);

  // Trigger only if autoStart is true (e.g. /discuss direct route or START click)
  useEffect(() => {
    if (!autoStart) return;
    runSyncedIntro();
    const audioEl = audioRef.current;
    return () => {
      stopTimers();
      stopLocalizedAudio();
      if (audioEl) {
        audioEl.pause();
        audioEl.currentTime = 0;
      }
    };
  }, [autoStart, runSyncedIntro, stopTimers]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    return () => stopTimers();
  }, [stopTimers]);

  const toggleVoice = () => {
    const audio = audioRef.current;
    setVoiceEnabled((prev) => {
      const next = !prev;
      if (!next) {
        if (audio) audio.pause();
        stopLocalizedAudio();
      } else if (next && audio && audioBlocked) {
        runSyncedIntro();
      }
      return next;
    });
  };

  const handleSend = () => {
    stopListening();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const isGreeting = /^(hi|hello|hey|good\s)/i.test(trimmed);
      const replyText = isGreeting
        ? "Hi! Just upload the file, take some rest, and have a cup of coffee. I'll handle the task!"
        : "Got it. I'm reviewing that now—feel free to upload your document or share more details.";

      setMessages((prev) => [
        ...prev,
        {
          id: `j-${Date.now()}`,
          sender: "jaybee",
          text: replyText,
        },
      ]);

      if (isGreeting && voiceEnabled) {
        const audioLang = getSavedAudioLanguage();
        if (audioLang !== "en") {
          speakTransliterated("/audio/jaybee-coffee.mp3", audioLang);
        } else {
          const replyAudio = new Audio("/audio/jaybee-coffee.mp3");
          replyAudio.play().catch(() => {
            // ignore if blocked
          });
        }
      }
    }, 450);
  };

  const playHandleAudio = () => {
    const isTourActive =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("advocatepro-tour-active") === "1";
    if (!voiceEnabled || isTourActive) return;
    const audioLang = getSavedAudioLanguage();
    if (audioLang !== "en") {
      speakTransliterated("/audio/jaybee-handle.mp3", audioLang);
      return;
    }
    const handleAudio = new Audio("/audio/jaybee-handle.mp3");
    handleAudio.play().catch(() => {
      // ignore if blocked
    });
  };

  useEffect(() => {
    const handleTourUpload = () => {
      const demoName = "Meridian_Lease_Agreement.pdf";
      const updatedMessages: ChatMessage[] = [
        {
          id: "tour-greeting",
          sender: "jaybee",
          text: "Hi, I'm Jaybee, how can I help you? Upload any legal document and I'll handle everything.",
        },
        {
          id: `uf-${Date.now()}`,
          sender: "user",
          text: `Uploaded ${demoName}`,
          fileName: demoName,
        },
        {
          id: `jf-${Date.now()}`,
          sender: "jaybee",
          text: "Give me some time, I'll handle everything!",
        },
      ];
      setMessages(updatedMessages);
      saveWorkspace({
        fileName: demoName,
        messages: updatedMessages,
        completed: true,
      });
      setUploadedFileName(demoName);
    };
    window.addEventListener("advocatepro:tour-upload", handleTourUpload);
    return () =>
      window.removeEventListener("advocatepro:tour-upload", handleTourUpload);
  }, []);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];

    const updatedMessages: ChatMessage[] = [
      ...messages,
      {
        id: `uf-${Date.now()}`,
        sender: "user",
        text: `Uploaded ${file.name}`,
        fileName: file.name,
      },
      {
        id: `jf-${Date.now()}`,
        sender: "jaybee",
        text: "Give me some time, I'll handle everything!",
      },
    ];
    setMessages(updatedMessages);
    saveWorkspace({
      fileName: file.name,
      messages: updatedMessages,
      completed: false,
    });
    setUploadedFileName(file.name);
    playHandleAudio();
  };

  if (uploadedFileName) {
    return (
      <WorkspaceSplit
        fileName={uploadedFileName}
        isDark={isDark}
        initialMessages={messages}
        onBackToHome={onBackToHome}
        onUploadMore={(newFile) => {
          const nextMsgs: ChatMessage[] = [
            ...messages,
            {
              id: `uf-${Date.now()}`,
              sender: "user",
              text: `Uploaded ${newFile.name}`,
              fileName: newFile.name,
            },
            {
              id: `jf-${Date.now()}`,
              sender: "jaybee",
              text: "Give me some time, I'll handle everything!",
            },
          ];
          setMessages(nextMsgs);
          saveWorkspace({
            fileName: newFile.name,
            messages: nextMsgs,
            completed: false,
          });
          setUploadedFileName(newFile.name);
          playHandleAudio();
        }}
      />
    );
  }

  const currentText = fullIntro.slice(0, typedLength);
  const [shownLine1 = "", shownLine2 = ""] = currentText.split("\n");
  const isOnLine1 = !currentText.includes("\n");

  return (
    <section
      id="discuss-section"
      aria-label="Conversation"
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      className={`relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 py-10 transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <PageSideImages
        isDark={isDark}
        leftSrc="/images/capabilities/caas-voice.jpg"
        leftAlt="Voice & Chamber Desk"
        rightSrc="/images/capabilities/live-courts.jpg"
        rightAlt="Courtroom Readiness"
      />
      {/* Real neural female voiceover audio */}
      <audio ref={audioRef} src="/audio/jaybee-intro.mp3" preload="auto" />

      {/* Back to Home Button (Top-Left) */}
      {onBackToHome && (
        <button
          type="button"
          onClick={() => {
            stopTimers();
            if (audioRef.current) audioRef.current.pause();
            onBackToHome();
          }}
          className={`fixed left-5 top-5 z-40 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium text-white transition-colors cursor-pointer ${
            isDark
              ? "bg-[#477894] hover:bg-[#38627a]"
              : "bg-[#12202b] hover:bg-[#38627a]"
          }`}
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          <span>{tr("Home", appLang)}</span>
        </button>
      )}

      <div className="relative z-10 w-full max-w-2xl flex flex-col items-center">
        {/* Typed Greeting (no page title/name anywhere) */}
        <motion.div
          layout
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-8 min-h-[84px]"
        >
          {started && (
            <>
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight leading-snug">
                <span>{shownLine1}</span>
                {isOnLine1 && !typingDone && (
                  <span
                    className={`inline-block w-[2.5px] h-[0.95em] align-middle ml-1 animate-pulse ${
                      isDark ? "bg-white" : "bg-black"
                    }`}
                  />
                )}
              </h2>
              {(currentText.includes("\n") || typingDone) && (
                <p className="mt-1.5 text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight leading-snug">
                  <span>{shownLine2}</span>
                  {!typingDone && (
                    <span
                      className={`inline-block w-[2.5px] h-[0.95em] align-middle ml-1 animate-pulse ${
                        isDark ? "bg-white" : "bg-black"
                      }`}
                    />
                  )}
                </p>
              )}
            </>
          )}
        </motion.div>

        {/* Prompt to start if scrolled here without clicking START */}
        {(!started || audioBlocked) && (
          <div className="mb-5 flex items-center gap-2">
            <button
              type="button"
              onClick={runSyncedIntro}
              className={`inline-flex items-center gap-2 rounded-2xl border px-6 py-3 text-sm font-medium transition-all cursor-pointer ${
                isDark
                  ? "border-white bg-white text-black hover:bg-white/90"
                  : "border-black bg-black text-white hover:bg-black/90"
              }`}
            >
              <SpeakerWaveIcon className="h-4 w-4" />
              <span>{tr("Start Discussion", appLang)}</span>
            </button>
          </div>
        )}

        {/* Minimal Replay / Refresh button nearby to reload audio + typing + chat */}
        {started && !audioBlocked && (
          <div className="mb-5 flex items-center gap-2">
            <button
              type="button"
              onClick={runSyncedIntro}
              aria-label="Replay voice and typing"
              title="Replay"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isDark
                  ? "border-white/20 bg-white/[0.06] text-white/80 hover:bg-white hover:text-black"
                  : "border-black/15 bg-black/[0.04] text-black/75 hover:bg-black hover:text-white"
              }`}
            >
              <ArrowPathIcon className="h-3.5 w-3.5" />
              <span>{tr("Replay", appLang)}</span>
            </button>
          </div>
        )}

        {/* Chat Interface (appears after typing completes) */}
        <AnimatePresence>
          {typingDone && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className={`w-full max-w-[620px] rounded-2xl border p-3.5 transition-colors ${
                isDark
                  ? isDragging
                    ? "border-[#477894] bg-[#13222e]/80 backdrop-blur-xl shadow-2xl"
                    : "border-white/15 bg-[#13222e]/80 backdrop-blur-xl shadow-xl"
                  : isDragging
                    ? "border-[#12202b] bg-white/95 backdrop-blur-xl shadow-xl"
                    : "border-white/70 bg-white/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(25,26,24,0.08)]"
              }`}
            >
              {/* Messages Area */}
              <div className="max-h-56 overflow-y-auto space-y-2.5 pr-1 mb-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed border ${
                      msg.sender === "jaybee"
                        ? isDark
                          ? "bg-white/[0.04] border-white/10 text-white/90 max-w-[88%]"
                          : "bg-black/[0.03] border-black/10 text-black/90 max-w-[88%]"
                        : isDark
                          ? "bg-white text-black border-white ml-auto max-w-[80%]"
                          : "bg-black text-white border-black ml-auto max-w-[80%]"
                    }`}
                  >
                    {msg.sender === "jaybee" && (
                      <p
                        className={`text-[10px] font-semibold tracking-widest uppercase mb-1 ${
                          isDark ? "text-white/60" : "text-black/55"
                        }`}
                      >
                        JAYBEE
                      </p>
                    )}
                    <div className="flex items-center gap-2">
                      {msg.fileName && (
                        <DocumentTextIcon className="h-4 w-4 shrink-0" />
                      )}
                      <span>
                        {msg.sender === "jaybee" ? tr(msg.text, appLang) : msg.text}
                      </span>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Row */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={(e) => handleFiles(e.target.files)}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                    isDark
                      ? "border-white/20 bg-white/[0.05] hover:bg-white/[0.12] text-white"
                      : "border-black/15 bg-black/[0.04] hover:bg-black/[0.08] text-black"
                  }`}
                >
                  <ArrowUpTrayIcon className="h-3.5 w-3.5" />
                  <span>{tr("Upload", appLang)}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleVoice}
                  aria-label={
                    voiceEnabled ? "Mute Jaybee voice" : "Unmute Jaybee voice"
                  }
                  title={voiceEnabled ? "Voice On" : "Voice Off"}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer shrink-0 ${
                    isDark
                      ? "border-white/20 bg-white/[0.05] hover:bg-white/[0.12] text-white"
                      : "border-black/15 bg-black/[0.04] hover:bg-black/[0.08] text-black"
                  }`}
                >
                  {voiceEnabled ? (
                    <SpeakerWaveIcon className="h-3.5 w-3.5" />
                  ) : (
                    <SpeakerXMarkIcon className="h-3.5 w-3.5 opacity-45" />
                  )}
                </button>

                <MicWaveformButton
                  isListening={isListening}
                  supported={micSupported}
                  onClick={toggleListening}
                  size="sm"
                />

                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    isListening
                      ? tr("Listening... speak to Jaybee", appLang)
                      : tr(
                          "Reply to Jaybee, ask a question, or drop a document...",
                          appLang
                        )
                  }
                  className={`flex-1 min-w-0 rounded-xl border px-3.5 py-2 text-xs focus:outline-none ${
                    isDark
                      ? "border-white/15 bg-black text-white placeholder:text-white/45 focus:border-white/50"
                      : "border-black/15 bg-white text-black placeholder:text-black/45 focus:border-black/50"
                  }`}
                />

                <button
                  type="submit"
                  className={`inline-flex items-center gap-1 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-all cursor-pointer shrink-0 ${
                    isDark
                      ? "bg-[#477894] hover:bg-[#38627a]"
                      : "bg-[#12202b] hover:bg-[#38627a]"
                  }`}
                >
                  <span>{tr("Send", appLang)}</span>
                  <span>&rarr;</span>
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
