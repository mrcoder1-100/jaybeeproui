"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  PaperAirplaneIcon,
  PauseIcon,
  PlayIcon,
  StopIcon,
  XMarkIcon,
  SparklesIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from "@heroicons/react/24/outline";
import { useVoiceInput } from "@/hooks/useVoiceInput";
import { MicWaveformButton } from "@/components/shared/MicWaveformButton";
import {
  getSavedAudioLanguage,
  speakTransliterated,
  stopLocalizedAudio,
  tr,
  useAppLanguage,
} from "@/lib/transliteration";

interface MiniMessage {
  id: string;
  sender: "jaybee" | "user";
  text: string;
}

const TOUR_PROMPT =
  "Hi Jaybee, please take me through this website and explain the overall thing";

export function JaybeeGuideWidget() {
  const router = useRouter();
  const pathname = usePathname();
  const appLang = useAppLanguage();

  const [open, setOpen] = useState(false);
  const [replyMode, setReplyMode] = useState<"voice" | "text">("voice");
  const replyModeRef = useRef<"voice" | "text">("voice");
  replyModeRef.current = replyMode;
  const [isMuted, setIsMuted] = useState(false);
  const isMutedRef = useRef(false);
  isMutedRef.current = isMuted;
  const [visibleAfterIntro, setVisibleAfterIntro] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<MiniMessage[]>([
    {
      id: "greet",
      sender: "jaybee",
      text: "Hi, I am Jaybee. Press the automated message below for a quick website tour, or send a text or voice message to have a conversation with me.",
    },
  ]);

  const [tourRunning, setTourRunning] = useState(false);
  const [tourStepLabel, setTourStepLabel] = useState("");
  const [tourStepNum, setTourStepNum] = useState(0);
  const [spotlightRect, setSpotlightRect] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);

  const cancelRef = useRef(false);
  const [tourPaused, setTourPaused] = useState(false);
  const tourPausedRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const greetAudioRef = useRef<HTMLAudioElement | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const handleSendRef = useRef<(override?: string) => void>(() => {});
  const tourStartingRef = useRef(false);

  const {
    isListening,
    supported: micSupported,
    silenceProgress,
    toggleListening,
    stopListening,
  } = useVoiceInput(
    (transcript) => {
      setInput(transcript);
    },
    (finalText) => {
      setInput("");
      handleSendRef.current(finalText);
    },
    3100
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  // Show floating AP button only after the LandingHero intro is scrolled past (or on subpages)
  useEffect(() => {
    const checkVisibility = () => {
      if (pathname !== "/" || tourRunning) {
        setVisibleAfterIntro(true);
        return;
      }
      setVisibleAfterIntro(window.scrollY > window.innerHeight * 0.45);
    };
    checkVisibility();
    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility);
    return () => {
      window.removeEventListener("scroll", checkVisibility);
      window.removeEventListener("resize", checkVisibility);
    };
  }, [pathname, tourRunning]);

  const wait = useCallback(async (ms: number) => {
    let elapsed = 0;
    while (elapsed < ms) {
      if (cancelRef.current) return;
      await new Promise<void>((resolve) => setTimeout(resolve, 100));
      if (!tourPausedRef.current) {
        elapsed += 100;
      }
    }
  }, []);

  const playAudioAndWait = useCallback((src: string, fallbackMs: number) => {
    return new Promise<void>((resolve) => {
      if (cancelRef.current) {
        resolve();
        return;
      }
      if (replyModeRef.current === "text" || isMutedRef.current) {
        wait(Math.min(fallbackMs, 1800)).then(resolve);
        return;
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.onended = null;
        audioRef.current = null;
      }

      const audioLang = getSavedAudioLanguage();
      if (audioLang !== "en") {
        speakTransliterated(src, audioLang, resolve);
        return;
      }

      const audio = new Audio(src);
      audioRef.current = audio;

      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        audio.onended = null;
        audio.onerror = null;
        resolve();
      };

      audio.onended = done;
      audio.onerror = () => {
        wait(fallbackMs).then(done);
      };

      audio.play().catch(() => {
        wait(fallbackMs).then(done);
      });
    });
  }, [wait]);

  const highlightElement = (selector: string) => {
    const el = document.querySelector(selector);
    if (!el) {
      setSpotlightRect(null);
      return;
    }
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      const r = el.getBoundingClientRect();
      setSpotlightRect({
        top: r.top - 6,
        left: r.left - 6,
        width: r.width + 12,
        height: r.height + 12,
      });
    }, 350);
  };

  const toggleTourPause = useCallback(() => {
    if (tourPausedRef.current) {
      tourPausedRef.current = false;
      setTourPaused(false);
      audioRef.current?.play().catch(() => {});
    } else {
      tourPausedRef.current = true;
      setTourPaused(true);
      audioRef.current?.pause();
    }
  }, []);

  const stopTour = useCallback(() => {
    cancelRef.current = true;
    tourPausedRef.current = false;
    setTourPaused(false);
    tourStartingRef.current = false;
    stopLocalizedAudio();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      audioRef.current = null;
    }
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem("advocatepro-tour-active");
    }
    setSpotlightRect(null);
    setTourRunning(false);
    setTourStepLabel("");
    setTourStepNum(0);
  }, []);

  const runGuidedTour = useCallback(async () => {
    cancelRef.current = false;
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("advocatepro-tour-active", "1");
    }
    setOpen(false);
    setTourRunning(true);

    try {
      // 1. Home Page
      setTourStepNum(1);
      setTourStepLabel("Home Page — AdvocatePro Overview");
      if (pathname !== "/") {
        router.push("/#home-section");
        await wait(900);
      } else {
        window.dispatchEvent(new Event("advocatepro:tour-exit-discuss"));
        await wait(300);
        document
          .getElementById("home-section")
          ?.scrollIntoView({ behavior: "smooth" });
        await wait(600);
      }
      if (cancelRef.current) return;
      await playAudioAndWait("/audio/tour/tour-home.mp3", 8000);
      if (cancelRef.current) return;

      // 2. Call Answering As A Service
      setTourStepNum(2);
      setTourStepLabel("Call Answering As A Service (CAAS)");
      router.push("/caas");
      await wait(900);
      if (cancelRef.current) return;
      await playAudioAndWait("/audio/tour/tour-caas.mp3", 8500);
      if (cancelRef.current) return;

      // 3. Proactive Intelligence (uses JAYBEE's own /audio/proactive.mp3 with zero overlap)
      setTourStepNum(3);
      setTourStepLabel("Proactive Intelligence");
      router.push("/proactive-intelligence");
      await wait(900);
      if (cancelRef.current) return;
      await playAudioAndWait("/audio/proactive.mp3", 22000);
      if (cancelRef.current) return;

      // 4. Operate Through WhatsApp (skipping Case Intelligence / Display Board)
      setTourStepNum(4);
      setTourStepLabel("Operate Through WhatsApp");
      router.push("/whatsapp");
      await wait(900);
      if (cancelRef.current) return;
      await playAudioAndWait("/audio/tour/tour-whatsapp.mp3", 8000);
      if (cancelRef.current) return;

      // 5. Back to Home -> Press START -> Chat & Document Upload -> Workspace Work
      setTourStepNum(5);
      setTourStepLabel("Start → Chat & Document Upload Demo");
      router.push("/#home-section");
      await wait(900);
      if (cancelRef.current) return;
      highlightElement('[data-tour="start-btn"]');
      await wait(700);
      if (cancelRef.current) return;
      setSpotlightRect(null);
      window.dispatchEvent(new Event("advocatepro:tour-start"));
      await wait(700);
      if (cancelRef.current) return;
      const startAudioPromise = playAudioAndWait(
        "/audio/tour/tour-start.mp3",
        10000
      );
      await wait(3500);
      if (!cancelRef.current) {
        window.dispatchEvent(new Event("advocatepro:tour-upload"));
      }
      await startAudioPromise;
      await wait(2500);
      if (cancelRef.current) return;

      // 6. Back to Home -> Highlight Workspace -> Open Workspace
      setTourStepNum(6);
      setTourStepLabel("Workspace — Access Your Worked Documents");
      window.dispatchEvent(new Event("advocatepro:tour-exit-discuss"));
      await wait(700);
      if (cancelRef.current) return;
      highlightElement('[data-tour="workspace-nav"]');
      await playAudioAndWait("/audio/tour/tour-workspace.mp3", 7500);
      if (cancelRef.current) return;
      setSpotlightRect(null);
      router.push("/workspace");
      await wait(2800);
      if (cancelRef.current) return;

      // 7. Features
      setTourStepNum(7);
      setTourStepLabel("Features Overview");
      router.push("/features");
      await wait(900);
      if (cancelRef.current) return;
      await playAudioAndWait("/audio/tour/tour-features.mp3", 9500);
      if (cancelRef.current) return;

      // 8. About Us
      setTourStepNum(8);
      setTourStepLabel("About Us — Our Team & Mission");
      router.push("/about");
      await wait(900);
      if (cancelRef.current) return;
      await playAudioAndWait("/audio/tour/tour-about.mp3", 9500);
      if (cancelRef.current) return;

      // 9. Pricing
      setTourStepNum(9);
      setTourStepLabel("Pricing Plans");
      router.push("/pricing");
      await wait(900);
      if (cancelRef.current) return;
      await playAudioAndWait("/audio/tour/tour-pricing.mp3", 8000);
    } finally {
      if (!cancelRef.current) {
        stopTour();
      }
    }
  }, [pathname, playAudioAndWait, router, stopTour]);

  const handleSend = (override?: string) => {
    const text = (override ?? input).trim();
    if (!text) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text },
    ]);
    if (!override) setInput("");

    const wantsTour =
      /(take me through|overall|explain|website|tour|walkthrough|guide me|step by step|சுற்றி|விளக்கு|இணையதள|वेबसाइट|दिखा|समझा|వెబ్‌సైట్|చూపిం|వివరిం|ವೆಬ್‌ಸೈಟ್|ತೋರಿಸಿ|ವಿವರಿಸಿ)/i.test(
        text
      );

    if (wantsTour) {
      if (tourStartingRef.current || tourRunning) return;
      tourStartingRef.current = true;
      setMessages((prev) => [
        ...prev,
        {
          id: `j-${Date.now()}`,
          sender: "jaybee",
          text: "Yeah, sure! Let's go through this website step by step.",
        },
      ]);
      if (greetAudioRef.current) {
        greetAudioRef.current.pause();
        greetAudioRef.current = null;
      }
      cancelRef.current = false;
      playAudioAndWait("/audio/tour/tour-confirm.mp3", 4500).then(() => {
        tourStartingRef.current = false;
        if (!cancelRef.current) {
          runGuidedTour();
        }
      });
      return;
    }

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `j-${Date.now()}`,
          sender: "jaybee",
          text: "I can help with contracts, CAAS, WhatsApp, or your Workspace — or ask me to take you through this website!",
        },
      ]);
    }, 350);
  };

  handleSendRef.current = handleSend;

  const handleTogglePopup = () => {
    if (open) {
      stopListening();
      if (greetAudioRef.current) {
        greetAudioRef.current.pause();
        greetAudioRef.current = null;
      }
      setOpen(false);
      return;
    }

    setOpen(true);
    if (tourRunning || replyModeRef.current === "text" || isMutedRef.current)
      return;

    const audioLang = getSavedAudioLanguage();
    if (audioLang !== "en") {
      speakTransliterated("/audio/tour/tour-greet.mp3", audioLang);
      return;
    }

    const greetAudio = new Audio("/audio/tour/tour-greet.mp3");
    greetAudioRef.current = greetAudio;
    greetAudio.play().catch(() => {
      // ignore if blocked
    });
  };

  return (
    <>
      {/* Virtual Spotlight Ring */}
      <AnimatePresence>
        {spotlightRect && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            style={{
              top: spotlightRect.top,
              left: spotlightRect.left,
              width: spotlightRect.width,
              height: spotlightRect.height,
            }}
            className="pointer-events-none fixed z-[60] rounded-2xl ring-4 ring-[#12202b] shadow-[0_0_24px_rgba(21,97,69,0.55)]"
          />
        )}
      </AnimatePresence>

      {/* Active Guided Tour Status Pill */}
      <AnimatePresence>
        {tourRunning && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-2rem)] sm:w-auto max-w-[calc(100vw-2rem)] sm:max-w-2xl flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-start gap-2 sm:gap-3 rounded-2xl sm:rounded-full border border-white/15 bg-[#0f1d28]/95 backdrop-blur-xl text-white px-3.5 sm:px-4 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.45)] text-xs"
            data-no-transliterate="true"
          >
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                tourPaused ? "bg-amber-400" : "bg-emerald-400 animate-ping"
              }`}
            />
            <span className="font-semibold text-[#7fb8db] shrink-0 whitespace-nowrap">
              {tr("Step", appLang)} {tourStepNum}/9
            </span>
            <span className="opacity-90 min-w-0 flex-1 sm:flex-none sm:max-w-md truncate">
              {tr(tourStepLabel, appLang)}
            </span>
            <button
              type="button"
              onClick={toggleTourPause}
              className="inline-flex items-center gap-1 rounded-full bg-[#477894] hover:bg-[#5c92b3] px-2.5 py-1 text-[11px] font-semibold cursor-pointer shrink-0"
            >
              {tourPaused ? (
                <>
                  <PlayIcon className="h-3 w-3" />
                  <span>{tr("Resume", appLang)}</span>
                </>
              ) : (
                <>
                  <PauseIcon className="h-3 w-3" />
                  <span>{tr("Pause", appLang)}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={stopTour}
              className="inline-flex items-center gap-1 rounded-full bg-red-600 hover:bg-red-700 px-2.5 py-1 text-[11px] font-semibold cursor-pointer shrink-0"
            >
              <StopIcon className="h-3 w-3" />
              <span>{tr("Stop", appLang)}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Small Text-Only Chatbot Pop-up */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            data-no-transliterate="true"
            className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-5 z-50 sm:w-[370px] max-h-[78vh] rounded-[28px] border border-white dark:border-[#12202b]/35 bg-white/95 dark:bg-[#13222e]/95 backdrop-blur-2xl text-[#12202b] dark:text-[#edf3f7] shadow-[0_24px_60px_rgba(5,10,25,0.42)] overflow-hidden flex flex-col"
          >
            <div className="bg-gradient-to-r from-[#477894] to-[#5e8fa9] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white p-1">
                  <img
                    src="/images/logo.png"
                    alt="AdvocatePro"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold">
                    {tr("JAYBEE Assistant", appLang)}
                  </p>
                  <p className="text-[11px] text-white/85">
                    <span className="font-brand-serif font-bold">
                      Advocate<span className="text-[#bfdbfe]">Pro</span>
                    </span>{" "}
                    {tr("Guide", appLang)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {/* Voice / Text Mode Switch */}
                <div
                  role="group"
                  aria-label="Assistant reply mode"
                  className="inline-flex items-center rounded-lg bg-black/20 p-0.5 text-[10px] font-semibold"
                >
                  <button
                    type="button"
                    onClick={() => setReplyMode("voice")}
                    className={`rounded-md px-2 py-1 transition-colors cursor-pointer ${
                      replyMode === "voice"
                        ? "bg-white text-[#12202b]"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    {tr("Voice", appLang)}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setReplyMode("text");
                      stopListening();
                      stopLocalizedAudio();
                      if (greetAudioRef.current) {
                        greetAudioRef.current.pause();
                        greetAudioRef.current = null;
                      }
                      if (audioRef.current) {
                        audioRef.current.pause();
                        audioRef.current = null;
                      }
                    }}
                    className={`rounded-md px-2 py-1 transition-colors cursor-pointer ${
                      replyMode === "text"
                        ? "bg-white text-[#12202b]"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    {tr("Text", appLang)}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close JAYBEE Assistant"
                  className="rounded-lg p-1 hover:bg-white/15 cursor-pointer"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-3.5 max-h-64 overflow-y-auto space-y-2.5 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${
                    m.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3 py-2 leading-relaxed ${
                      m.sender === "user"
                        ? "bg-[#12202b] text-white"
                        : "bg-white/60 dark:bg-white/10"
                    }`}
                  >
                    {m.sender === "jaybee" || m.text === TOUR_PROMPT
                      ? tr(m.text, appLang)
                      : m.text}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="px-3 pb-2">
              <button
                type="button"
                onClick={() => handleSend(TOUR_PROMPT)}
                className="w-full text-left rounded-xl border border-[#12202b]/35 bg-[#12202b]/10 hover:bg-[#12202b]/15 px-3 py-2 text-[11px] font-medium text-[#12202b] dark:text-[#7fb8db] flex items-center gap-2 cursor-pointer transition-colors"
              >
                <SparklesIcon className="h-3.5 w-3.5 shrink-0" />
                <span>
                  &ldquo;{tr(TOUR_PROMPT, appLang)}&rdquo;
                </span>
              </button>
            </div>

            {replyMode === "voice" ? (
              <div className="border-t border-white/70 dark:border-white/15 px-3 py-3 flex flex-col items-center gap-2">
                <div className="flex items-center justify-center gap-3">
                  {micSupported ? (
                    <MicWaveformButton
                      isListening={isListening}
                      supported={micSupported}
                      silenceProgress={silenceProgress}
                      onClick={toggleListening}
                      size="md"
                      className="!h-11 !w-11 shadow-sm"
                    />
                  ) : (
                    <span className="text-[11px] opacity-60">
                      {tr("Mic unsupported", appLang)}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setIsMuted((prev) => {
                        const next = !prev;
                        if (next) {
                          if (greetAudioRef.current) {
                            greetAudioRef.current.pause();
                            greetAudioRef.current = null;
                          }
                          if (audioRef.current) {
                            audioRef.current.pause();
                            audioRef.current = null;
                          }
                        }
                        return next;
                      });
                    }}
                    aria-label={isMuted ? "Unmute Jaybee voice" : "Mute Jaybee voice"}
                    title={isMuted ? "Unmute Jaybee" : "Mute Jaybee"}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                      isMuted
                        ? "border-red-500/40 bg-red-500/10 text-red-500"
                        : "border-white/70 dark:border-white/15 bg-white/60 dark:bg-white/10 hover:bg-[#e4e1d6] dark:hover:bg-white/20"
                    }`}
                  >
                    {isMuted ? (
                      <SpeakerXMarkIcon className="h-4 w-4" />
                    ) : (
                      <SpeakerWaveIcon className="h-4 w-4 text-[#12202b] dark:text-[#7fb8db]" />
                    )}
                  </button>
                </div>

                {isListening && (
                  <p className="text-[11px] opacity-75 text-center truncate max-w-full px-2">
                    {input || tr("Listening...", appLang)}
                  </p>
                )}
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="border-t border-white/70 dark:border-white/15 p-2.5 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={tr("Ask Jaybee...", appLang)}
                  className="flex-1 bg-transparent px-2 py-1 text-xs focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#12202b] hover:bg-[#38627a] text-white cursor-pointer"
                >
                  <PaperAirplaneIcon className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Circle Button with AdvocatePro Logo (shown after LandingHero intro) */}
      {visibleAfterIntro && (
        <button
          type="button"
          onClick={handleTogglePopup}
          aria-label="Open JAYBEE Guide"
          className="fixed bottom-5 right-5 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-white hover:bg-[#f4f8fb] p-2.5 shadow-xl ring-2 ring-[#477894]/40 dark:ring-white/30 transition-transform hover:scale-105 cursor-pointer"
        >
          <img
            src="/images/logo.png"
            alt="AdvocatePro"
            className="h-full w-full object-contain"
          />
        </button>
      )}
    </>
  );
}
