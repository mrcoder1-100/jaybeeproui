"use client";

import { useState } from "react";
import {
  SparklesIcon,
  PencilSquareIcon,
  SunIcon,
  FireIcon,
  PaintBrushIcon,
  ArrowRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { BreathingExercise } from "./BreathingExercise";
import { DailyJournaling } from "./DailyJournaling";
import { BubbleBreaking } from "./BubbleBreaking";
import { FloatingLanternRelease } from "./FloatingLanternRelease";
import { PaintYourMood } from "./PaintYourMood";

export type StressActivityId =
  | "breathing"
  | "journaling"
  | "bubbles"
  | "lantern"
  | "paint";

const ACTIVITIES: {
  id: StressActivityId;
  title: string;
  subtitle: string;
  tag: string;
  icon: typeof SparklesIcon;
}[] = [
  {
    id: "breathing",
    title: "Breathing Exercises",
    subtitle: "Relax and breathe",
    tag: "1 · 3 · 5 Min",
    icon: SunIcon,
  },
  {
    id: "journaling",
    title: "Daily Journaling",
    subtitle: "Write your thoughts",
    tag: "Private",
    icon: PencilSquareIcon,
  },
  {
    id: "bubbles",
    title: "Bubble Breaking",
    subtitle: "Play and unwind",
    tag: "Playful",
    icon: SparklesIcon,
  },
  {
    id: "lantern",
    title: "Lantern Release",
    subtitle: "Let your worries go",
    tag: "Calm",
    icon: FireIcon,
  },
  {
    id: "paint",
    title: "Paint Your Mood",
    subtitle: "Express yourself with colours",
    tag: "Canvas",
    icon: PaintBrushIcon,
  },
];

interface StressBusterHubProps {
  isDark: boolean;
  /** Provided when opened as an overlay inside Workspace so user can close without losing work */
  onClose?: () => void;
}

export function StressBusterHub({ isDark, onClose }: StressBusterHubProps) {
  const [active, setActive] = useState<StressActivityId | null>(null);

  const surface = isDark
    ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15 text-[#edf3f7]"
    : "bg-white/95 backdrop-blur-xl border-white/70 text-[#12202b]";

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] mb-3 ${
              isDark
                ? "border-[#477894]/50 bg-[#477894]/15 text-[#7fb8db]"
                : "border-[#12202b]/30 bg-[#12202b]/10 text-[#12202b]"
            }`}
          >
            JAYBEE &middot; Stress Buster
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-normal tracking-tight">
            Your Relaxation Space
          </h1>
          <p className="mt-2 text-sm sm:text-base opacity-70">
            Take a little break. Choose what feels right.
          </p>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Return to Workspace"
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold cursor-pointer transition-colors ${
              isDark
                ? "border-white/15 bg-[#13222e]/80 backdrop-blur-xl hover:bg-white/10"
                : "border-white/70 bg-white/95 backdrop-blur-xl hover:bg-black/5"
            }`}
          >
            <XMarkIcon className="h-4 w-4" />
            <span>Back to Workspace</span>
          </button>
        )}
      </div>

      {/* Active Activity or 5-Card Grid */}
      {active === "breathing" && (
        <BreathingExercise isDark={isDark} onExit={() => setActive(null)} />
      )}
      {active === "journaling" && (
        <DailyJournaling isDark={isDark} onExit={() => setActive(null)} />
      )}
      {active === "bubbles" && (
        <BubbleBreaking isDark={isDark} onExit={() => setActive(null)} />
      )}
      {active === "lantern" && (
        <FloatingLanternRelease isDark={isDark} onExit={() => setActive(null)} />
      )}
      {active === "paint" && (
        <PaintYourMood isDark={isDark} onExit={() => setActive(null)} />
      )}

      {!active && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACTIVITIES.map((act) => {
            const Icon = act.icon;
            return (
              <button
                key={act.id}
                type="button"
                onClick={() => setActive(act.id)}
                className={`group text-left rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 cursor-pointer ${surface} ${
                  isDark ? "hover:border-[#477894]" : "hover:border-[#12202b]"
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isDark
                          ? "border-white/20 text-white"
                          : "border-black/15 text-black"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-50">
                      {act.tag}
                    </span>
                  </div>
                  <h2 className="text-base font-semibold tracking-tight">
                    {act.title}
                  </h2>
                  <p className="mt-1 text-xs opacity-65">{act.subtitle}</p>
                </div>

                <div className="mt-6 pt-3 border-t border-current/10 flex items-center gap-1.5 text-xs font-semibold text-[#12202b] dark:text-[#7fb8db]">
                  <span>Open</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
