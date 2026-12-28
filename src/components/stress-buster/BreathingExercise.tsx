"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  PauseIcon,
  PlayIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  CheckCircleIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";
import { playSoftChime, startAmbientPad } from "@/lib/stressBusterAudio";

interface BreathingExerciseProps {
  isDark: boolean;
  onExit: () => void;
}

const DURATIONS = [
  { label: "1 min", seconds: 60 },
  { label: "3 min", seconds: 180 },
  { label: "5 min", seconds: 300 },
];

// 4s Inhale -> 4s Hold -> 4s Exhale (12s cycle)
const CYCLE_SECONDS = 12;

export function BreathingExercise({ isDark, onExit }: BreathingExerciseProps) {
  const [selectedSeconds, setSelectedSeconds] = useState(60);
  const [remaining, setRemaining] = useState(60);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [elapsedInCycle, setElapsedInCycle] = useState(0);
  const stopAudioRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (soundOn && running && !completed) {
      stopAudioRef.current = startAmbientPad();
    } else {
      stopAudioRef.current?.();
      stopAudioRef.current = null;
    }
    return () => {
      stopAudioRef.current?.();
      stopAudioRef.current = null;
    };
  }, [soundOn, running, completed]);

  useEffect(() => {
    if (!running || completed) return;
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setCompleted(true);
          playSoftChime();
          return 0;
        }
        return prev - 1;
      });
      setElapsedInCycle((prev) => (prev + 1) % CYCLE_SECONDS);
    }, 1000);
    return () => clearInterval(id);
  }, [running, completed]);

  const phaseLabel =
    elapsedInCycle < 4 ? "Inhale" : elapsedInCycle < 8 ? "Hold" : "Exhale";

  const targetScale =
    !running && !completed
      ? 1
      : elapsedInCycle < 4
        ? 1.38
        : elapsedInCycle < 8
          ? 1.38
          : 0.9;

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const selectDuration = (sec: number) => {
    setRunning(false);
    setCompleted(false);
    setSelectedSeconds(sec);
    setRemaining(sec);
    setElapsedInCycle(0);
  };

  const surface = isDark
    ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15 text-[#edf3f7]"
    : "bg-white/95 backdrop-blur-xl border-white/70 text-[#12202b]";

  const accentBtn = isDark
    ? "bg-[#477894] hover:bg-[#38627a] text-white"
    : "bg-[#12202b] hover:bg-[#38627a] text-white";

  return (
    <div className={`rounded-3xl border p-6 sm:p-10 ${surface}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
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

        <div className="flex items-center gap-2">
          {DURATIONS.map((d) => (
            <button
              key={d.seconds}
              type="button"
              onClick={() => selectDuration(d.seconds)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedSeconds === d.seconds
                  ? accentBtn
                  : isDark
                    ? "border border-white/15 text-white/70 hover:text-white"
                    : "border border-white/70 text-black/70 hover:text-black"
              }`}
            >
              {d.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            aria-label={soundOn ? "Mute ambient sound" : "Enable ambient sound"}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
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
            <span className="hidden sm:inline">
              {soundOn ? "Sound On" : "Sound Off"}
            </span>
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center text-center py-4">
        <h2 className="font-editorial text-2xl sm:text-3xl font-normal">
          Breathing Exercises
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm opacity-65">
          Follow the circle — 4s inhale, 4s hold, 4s exhale.
        </p>

        {/* Animated Breathing Circle */}
        <div className="relative my-12 flex h-56 w-56 items-center justify-center">
          <motion.div
            animate={{ scale: targetScale }}
            transition={{ duration: 3.8, ease: "easeInOut" }}
            className={`absolute inset-6 rounded-full border-2 ${
              isDark
                ? "border-[#477894]/70 bg-[#477894]/15"
                : "border-[#12202b]/60 bg-[#12202b]/10"
            }`}
          />
          <motion.div
            animate={{ scale: targetScale * 0.85 }}
            transition={{ duration: 3.8, ease: "easeInOut" }}
            className={`relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full border ${
              isDark
                ? "border-[#477894] bg-transparent"
                : "border-[#12202b] bg-transparent"
            }`}
          >
            <span className="text-sm font-semibold tracking-wider uppercase">
              {completed ? "Done" : running ? phaseLabel : "Ready"}
            </span>
            <span className="mt-1 font-mono text-lg font-medium opacity-80">
              {formatTime(remaining)}
            </span>
          </motion.div>
        </div>

        {completed ? (
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-[#12202b]/30 bg-[#12202b]/10 px-5 py-3 text-sm font-medium">
              <CheckCircleIcon className="h-5 w-5 text-[#12202b]" />
              <span>Session complete. Take a calm moment before returning.</span>
            </div>
            <div>
              <button
                type="button"
                onClick={() => selectDuration(selectedSeconds)}
                className={`rounded-xl px-6 py-2.5 text-xs font-semibold cursor-pointer ${accentBtn}`}
              >
                Start Another Session
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className={`inline-flex items-center gap-2 rounded-2xl px-7 py-3 text-sm font-semibold cursor-pointer transition-all ${accentBtn}`}
            >
              {running ? (
                <>
                  <PauseIcon className="h-4 w-4" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <PlayIcon className="h-4 w-4" />
                  <span>{remaining < selectedSeconds ? "Resume" : "Begin"}</span>
                </>
              )}
            </button>
            {(running || remaining < selectedSeconds) && (
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setCompleted(true);
                  playSoftChime();
                }}
                className={`rounded-2xl border px-5 py-3 text-sm font-medium cursor-pointer transition-colors ${
                  isDark
                    ? "border-white/15 hover:bg-white/10"
                    : "border-white/70 hover:bg-black/5"
                }`}
              >
                Finish
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
