"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeftIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";
import { playSoftChime, startAmbientPad } from "@/lib/stressBusterAudio";

interface FloatingLanternReleaseProps {
  isDark: boolean;
  onExit: () => void;
}

const STARS = [
  { x: 12, y: 18, s: 2 },
  { x: 24, y: 34, s: 1.5 },
  { x: 38, y: 12, s: 2.2 },
  { x: 52, y: 26, s: 1.6 },
  { x: 67, y: 15, s: 2 },
  { x: 78, y: 38, s: 1.4 },
  { x: 88, y: 20, s: 2.2 },
  { x: 19, y: 62, s: 1.5 },
  { x: 44, y: 54, s: 1.8 },
  { x: 72, y: 60, s: 1.6 },
  { x: 91, y: 48, s: 1.5 },
];

export function FloatingLanternRelease({
  isDark,
  onExit,
}: FloatingLanternReleaseProps) {
  const [message, setMessage] = useState("");
  const [releasedMessage, setReleasedMessage] = useState<string | null>(null);
  const [releasedKey, setReleasedKey] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const stopAudioRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (soundOn) {
      stopAudioRef.current = startAmbientPad();
    } else {
      stopAudioRef.current?.();
      stopAudioRef.current = null;
    }
    return () => {
      stopAudioRef.current?.();
      stopAudioRef.current = null;
    };
  }, [soundOn]);

  const handleRelease = () => {
    const text = message.trim() || "Letting go with peace";
    setReleasedMessage(text);
    setReleasedKey((k) => k + 1);
    setMessage("");
    if (soundOn) playSoftChime();
  };

  const surface = isDark
    ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15 text-[#edf3f7]"
    : "bg-white/95 backdrop-blur-xl border-white/70 text-[#12202b]";

  return (
    <div className={`rounded-3xl border p-6 sm:p-8 ${surface}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <button
          type="button"
          onClick={onExit}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
            isDark
              ? "border-white/15 hover:bg-white/10"
              : "border-white/70 hover:bg-black/5"
          }`}
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          <span>Back to Space</span>
        </button>

        <button
          type="button"
          onClick={() => setSoundOn((s) => !s)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer ${
            isDark
              ? "border-white/15 hover:bg-white/10"
              : "border-white/70 hover:bg-black/5"
          }`}
        >
          {soundOn ? (
            <SpeakerWaveIcon className="h-4 w-4 text-[#477894]" />
          ) : (
            <SpeakerXMarkIcon className="h-4 w-4 opacity-60" />
          )}
          <span>{soundOn ? "Ambient On" : "Ambient Off"}</span>
        </button>
      </div>

      <div className="mb-4">
        <h2 className="font-editorial text-2xl font-normal">
          Floating Lantern Release
        </h2>
        <p className="text-xs opacity-65">
          Write a worry or thought, release it into the night sky, and watch it
          fade. Nothing is saved.
        </p>
      </div>

      {/* Peaceful Night-Sky Scene */}
      <div className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0b1021] via-[#121933] to-[#1a223f] text-white flex flex-col items-center justify-end p-6">
        {/* Twinkling Stars */}
        {STARS.map((star, idx) => (
          <motion.span
            key={idx}
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{
              duration: 2.5 + (idx % 3),
              repeat: Infinity,
              delay: idx * 0.25,
            }}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.s * 2}px`,
              height: `${star.s * 2}px`,
            }}
            className="absolute rounded-full bg-white/80"
          />
        ))}

        {/* Released Floating Lantern */}
        <AnimatePresence>
          {releasedMessage && (
            <motion.div
              key={releasedKey}
              initial={{ y: 40, scale: 1, opacity: 1 }}
              animate={{ y: -360, scale: 0.45, opacity: 0 }}
              transition={{ duration: 6.5, ease: "easeOut" }}
              onAnimationComplete={() => setReleasedMessage(null)}
              className="absolute bottom-24 flex flex-col items-center pointer-events-none"
            >
              <div className="relative flex h-28 w-24 flex-col items-center justify-center rounded-t-3xl rounded-b-xl border border-amber-200/60 bg-gradient-to-b from-amber-300/90 via-amber-400/85 to-orange-500/85 px-2 text-center shadow-[0_0_38px_rgba(251,191,36,0.55)]">
                <p className="text-[10px] font-medium leading-tight text-[#2b1808] line-clamp-3">
                  {releasedMessage}
                </p>
                <div className="absolute -bottom-2 h-3 w-8 rounded-b-full bg-amber-200/80 blur-[2px]" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compose & Release Controls */}
        <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/15 bg-black/35 backdrop-blur-md p-3 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleRelease();
            }}
            maxLength={90}
            placeholder="Write a thought or worry to let go..."
            className="flex-1 bg-transparent px-3 py-2 text-xs text-white placeholder:text-white/50 outline-none"
          />
          <button
            type="button"
            onClick={handleRelease}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-semibold text-[#1e1406] hover:bg-amber-300 transition-colors cursor-pointer"
          >
            <PaperAirplaneIcon className="h-3.5 w-3.5 -rotate-45" />
            <span>Release</span>
          </button>
        </div>
      </div>
    </div>
  );
}
