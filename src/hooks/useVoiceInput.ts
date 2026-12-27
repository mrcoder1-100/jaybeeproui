"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence?: number;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error?: string;
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

const FATAL_ERRORS = new Set([
  "not-allowed",
  "service-not-allowed",
  "audio-capture",
]);

function pickBestTranscript(result: SpeechRecognitionResultLike): string {
  const count = result.length || 1;
  let best = result[0]?.transcript || "";
  let bestConf = result[0]?.confidence ?? 0;

  for (let i = 1; i < count; i++) {
    const alt = result[i];
    if (!alt) continue;
    const conf = alt.confidence ?? 0;
    if (conf > bestConf && alt.transcript.trim()) {
      best = alt.transcript;
      bestConf = conf;
    }
  }
  return best;
}

export function useVoiceInput(
  onTranscript: (text: string) => void,
  onFinal?: (text: string) => void,
  silenceMs: number = 3100
) {
  const [isListening, setIsListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const [silenceProgress, setSilenceProgress] = useState(0);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const manualStopRef = useRef(false);
  const fatalErrorRef = useRef(false);
  const finalBufferRef = useRef("");
  const lastFinalRef = useRef("");
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressRafRef = useRef<number | null>(null);
  const silenceStartRef = useRef<number>(0);

  const onTranscriptRef = useRef(onTranscript);
  const onFinalRef = useRef(onFinal);
  onTranscriptRef.current = onTranscript;
  onFinalRef.current = onFinal;

  const clearSilenceTimer = () => {
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (progressRafRef.current) {
      cancelAnimationFrame(progressRafRef.current);
      progressRafRef.current = null;
    }
    setSilenceProgress(0);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    if (!win.SpeechRecognition && !win.webkitSpeechRecognition) {
      setSupported(false);
    }
    return () => {
      manualStopRef.current = true;
      clearSilenceTimer();
      recognitionRef.current?.stop();
    };
  }, []);

  const stopListening = useCallback(() => {
    manualStopRef.current = true;
    clearSilenceTimer();
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
    setIsListening(false);
  }, []);

  const startRecognition = useCallback(() => {
    if (typeof window === "undefined") return;
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Ctor) {
      setSupported(false);
      return;
    }

    const recognition = new Ctor();
    // Continuous listening prevents cutting off before the user speaks or during short pauses
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;
    recognition.lang = "en-IN";

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      let sessionFinal = "";
      let sessionInterim = "";

      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        const piece = pickBestTranscript(res);
        if (res.isFinal) {
          sessionFinal += piece + " ";
        } else {
          sessionInterim += piece;
        }
      }

      const fullFinal = `${finalBufferRef.current} ${sessionFinal}`
        .replace(/\s+/g, " ")
        .trim();
      lastFinalRef.current = fullFinal;

      const combined = `${fullFinal} ${sessionInterim}`
        .replace(/\s+/g, " ")
        .trim();

      if (combined) {
        onTranscriptRef.current(combined);
      }

      // If caller wants auto-submit on final speech, wait `silenceMs` (default 4.2s)
      // of silence after the last spoken word before cutting off & proceeding.
      if (onFinalRef.current && combined) {
        clearSilenceTimer();
        silenceStartRef.current = performance.now();
        const tick = () => {
          const elapsed = performance.now() - silenceStartRef.current;
          const pct = Math.min(1, elapsed / Math.max(1, silenceMs));
          setSilenceProgress(pct);
          if (pct < 1) {
            progressRafRef.current = requestAnimationFrame(tick);
          }
        };
        progressRafRef.current = requestAnimationFrame(tick);

        silenceTimerRef.current = setTimeout(() => {
          const finalText = combined.trim();
          if (finalText) {
            manualStopRef.current = true;
            clearSilenceTimer();
            try {
              recognition.stop();
            } catch {
              // ignore
            }
            setIsListening(false);
            onFinalRef.current?.(finalText);
          }
        }, silenceMs);
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
      const err = event?.error || "";
      if (FATAL_ERRORS.has(err)) {
        fatalErrorRef.current = true;
        manualStopRef.current = true;
        clearSilenceTimer();
        setIsListening(false);
      }
      // For non-fatal "no-speech" / "aborted", onend will handle seamless restart if user hasn't stopped
    };

    recognition.onend = () => {
      if (!manualStopRef.current && !fatalErrorRef.current) {
        // Preserve already-finalized text and restart seamlessly if browser timed out
        finalBufferRef.current = lastFinalRef.current;
        try {
          recognition.start();
          return;
        } catch {
          // fall through to stopped state
        }
      }
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
    }
  }, [silenceMs]);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
      return;
    }
    manualStopRef.current = false;
    fatalErrorRef.current = false;
    finalBufferRef.current = "";
    lastFinalRef.current = "";
    clearSilenceTimer();
    startRecognition();
  }, [isListening, startRecognition, stopListening]);

  return {
    isListening,
    supported,
    silenceProgress,
    toggleListening,
    stopListening,
  };
}
