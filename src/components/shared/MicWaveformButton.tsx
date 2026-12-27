"use client";

import { motion } from "framer-motion";
import { MicrophoneIcon } from "@heroicons/react/24/outline";

interface MicWaveformButtonProps {
  isListening: boolean;
  supported: boolean;
  /** 0 to 1 progress of the 4.2s silence countdown ring */
  silenceProgress?: number;
  onClick: () => void;
  className?: string;
  size?: "sm" | "md";
}

/**
 * Mic button with live 3-bar pulsing waveform and circular 4.2s silence countdown ring.
 */
export function MicWaveformButton({
  isListening,
  supported,
  silenceProgress = 0,
  onClick,
  className = "",
  size = "sm",
}: MicWaveformButtonProps) {
  const dim = size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const r = 14;
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference * (1 - silenceProgress);

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!supported}
      aria-label={isListening ? "Stop listening" : "Speak to Jaybee"}
      title={
        !supported
          ? "Voice input not supported in this browser"
          : isListening
            ? "Listening — pauses 3.1s before sending"
            : "Speak to Jaybee"
      }
      className={`relative inline-flex ${dim} shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer disabled:opacity-40 ${
        isListening
          ? "bg-[#156145] text-white"
          : "bg-[#f0eee6] dark:bg-white/10 hover:bg-[#e4e1d6] dark:hover:bg-white/20"
      } ${className}`}
    >
      {/* 4.2s Silence Countdown SVG Ring */}
      {isListening && (
        <svg
          viewBox="0 0 36 36"
          className="pointer-events-none absolute -inset-1 h-[calc(100%+8px)] w-[calc(100%+8px)] -rotate-90"
        >
          <circle
            cx="18"
            cy="18"
            r={r}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="2"
          />
          {silenceProgress > 0 && (
            <circle
              cx="18"
              cy="18"
              r={r}
              fill="none"
              stroke="#3ca37c"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          )}
        </svg>
      )}

      {/* Live 3-bar Waveform when listening, Microphone icon when idle */}
      {isListening ? (
        <span className="flex items-center gap-[2px] h-3.5" aria-hidden="true">
          {[0, 0.15, 0.3].map((delay, idx) => (
            <motion.span
              key={idx}
              animate={{ height: ["4px", "13px", "5px"] }}
              transition={{
                duration: 0.65,
                repeat: Infinity,
                delay,
                ease: "easeInOut",
              }}
              className="w-[2.5px] rounded-full bg-white"
            />
          ))}
        </span>
      ) : (
        <MicrophoneIcon className="h-3.5 w-3.5" />
      )}
    </button>
  );
}
