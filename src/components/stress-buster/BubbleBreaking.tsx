"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from "@heroicons/react/24/outline";
import { playBubblePopSound } from "@/lib/stressBusterAudio";

interface BubbleBreakingProps {
  isDark: boolean;
  onExit: () => void;
}

interface Bubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  color: string;
}

interface PopRing {
  x: number;
  y: number;
  r: number;
  alpha: number;
  color: string;
}

const COLORS = [
  "rgba(21, 97, 69, 0.55)",
  "rgba(60, 163, 124, 0.55)",
  "rgba(99, 179, 237, 0.55)",
  "rgba(246, 173, 85, 0.55)",
  "rgba(183, 148, 244, 0.55)",
  "rgba(246, 135, 179, 0.55)",
];

export function BubbleBreaking({ isDark, onExit }: BubbleBreakingProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [mode, setMode] = useState<"free" | 30 | 60>("free");
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const soundRef = useRef(soundOn);
  soundRef.current = soundOn;

  useEffect(() => {
    if (mode === "free") {
      setTimeLeft(null);
      setFinished(false);
      return;
    }
    setTimeLeft(mode);
    setFinished(false);
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bubbles: Bubble[] = [];
    const pops: PopRing[] = [];

    const spawnBubble = (randomY = false) => {
      const r = 18 + Math.random() * 26;
      bubbles.push({
        x: r + Math.random() * Math.max(40, canvas.width - r * 2),
        y: randomY ? Math.random() * canvas.height : canvas.height + r + 10,
        r,
        vy: 0.65 + Math.random() * 1.15,
        vx: (Math.random() - 0.5) * 0.45,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 16; i++) spawnBubble(true);

    let rafId = 0;
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      while (bubbles.length < 18) spawnBubble(false);

      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.y -= b.vy;
        b.x += b.vx;
        if (b.x < b.r || b.x > canvas.width - b.r) b.vx *= -1;
        if (b.y < -b.r - 10) {
          bubbles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = isDark
          ? "rgba(255,255,255,0.35)"
          : "rgba(25,26,24,0.2)";
        ctx.stroke();

        // Highlight glint
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.32, b.y - b.r * 0.32, b.r * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.fill();
      }

      for (let i = pops.length - 1; i >= 0; i--) {
        const p = pops[i];
        p.r += 2.2;
        p.alpha -= 0.05;
        if (p.alpha <= 0) {
          pops.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    const handlePointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        const dist = Math.hypot(px - b.x, py - b.y);
        if (dist <= b.r + 6) {
          pops.push({ x: b.x, y: b.y, r: b.r, alpha: 0.9, color: b.color });
          bubbles.splice(i, 1);
          spawnBubble(false);
          if (soundRef.current) playBubblePopSound();
          break;
        }
      }
    };

    canvas.addEventListener("pointerdown", handlePointer);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", handlePointer);
    };
  }, [isDark]);

  const surface = isDark
    ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15 text-[#edf3f7]"
    : "bg-white/95 backdrop-blur-xl border-white/70 text-[#12202b]";

  const accentBtn = isDark
    ? "bg-[#477894] text-white"
    : "bg-[#12202b] text-white";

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

        <div className="flex items-center gap-2">
          {(["free", 30, 60] as const).map((m) => (
            <button
              key={String(m)}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                mode === m
                  ? accentBtn
                  : isDark
                    ? "border border-white/15 text-white/70"
                    : "border border-white/70 text-black/70"
              }`}
            >
              {m === "free" ? "Free Play" : `${m}s`}
            </button>
          ))}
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
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="font-editorial text-2xl font-normal">
            Bubble Breaking
          </h2>
          <p className="text-xs opacity-65">
            Tap any bubble to pop it — no score, no rush.
          </p>
        </div>
        {timeLeft !== null && (
          <span className="font-mono text-sm font-semibold px-3 py-1 rounded-xl border border-current/15">
            {finished ? "Time's up — keep popping or exit" : `${timeLeft}s`}
          </span>
        )}
      </div>

      <div
        className={`relative h-[380px] w-full overflow-hidden rounded-2xl border ${
          isDark
            ? "border-white/15 bg-transparent"
            : "border-white/70 bg-transparent"
        }`}
      >
        <canvas ref={canvasRef} className="h-full w-full cursor-pointer" />
      </div>
    </div>
  );
}
