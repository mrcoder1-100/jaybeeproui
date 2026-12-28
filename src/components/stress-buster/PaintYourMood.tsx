"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
  ArrowDownTrayIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

interface PaintYourMoodProps {
  isDark: boolean;
  onExit: () => void;
}

const PALETTE = [
  "#12202b",
  "#12202b",
  "#e53e3e",
  "#dd6b20",
  "#ecc94b",
  "#38a169",
  "#3182ce",
  "#805ad5",
  "#d53f8c",
  "#ffffff",
];

const BRUSH_SIZES = [3, 7, 14, 24];

export function PaintYourMood({ isDark, onExit }: PaintYourMoodProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [color, setColor] = useState("#12202b");
  const [brushSize, setBrushSize] = useState(7);
  const [isEraser, setIsEraser] = useState(false);
  const [drawing, setDrawing] = useState(false);

  const historyRef = useRef<ImageData[]>([]);
  const historyIdxRef = useRef<number>(-1);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const bgFill = isDark ? "#13222e" : "#ffffff";

  const syncHistoryFlags = () => {
    setCanUndo(historyIdxRef.current > 0);
    setCanRedo(historyIdxRef.current < historyRef.current.length - 1);
  };

  const pushSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
    historyRef.current = historyRef.current.slice(0, historyIdxRef.current + 1);
    historyRef.current.push(snap);
    historyIdxRef.current = historyRef.current.length - 1;
    syncHistoryFlags();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = bgFill;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    historyRef.current = [ctx.getImageData(0, 0, canvas.width, canvas.height)];
    historyIdxRef.current = 0;
    syncHistoryFlags();
  }, [bgFill]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const startStroke = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = brushSize;
    ctx.strokeStyle = isEraser ? bgFill : color;
    setDrawing(true);
  };

  const moveStroke = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endStroke = () => {
    if (!drawing) return;
    setDrawing(false);
    pushSnapshot();
  };

  const handleUndo = () => {
    if (historyIdxRef.current <= 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    historyIdxRef.current -= 1;
    ctx.putImageData(historyRef.current[historyIdxRef.current], 0, 0);
    syncHistoryFlags();
  };

  const handleRedo = () => {
    if (historyIdxRef.current >= historyRef.current.length - 1) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    historyIdxRef.current += 1;
    ctx.putImageData(historyRef.current[historyIdxRef.current], 0, 0);
    syncHistoryFlags();
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.fillStyle = bgFill;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    pushSnapshot();
  };

  const handleSaveImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `jaybee-mood-${Date.now()}.png`;
    link.href = url;
    link.click();
  };

  const surface = isDark
    ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15 text-[#edf3f7]"
    : "bg-white/95 backdrop-blur-xl border-white/70 text-[#12202b]";

  const toolBtn = `rounded-xl border p-2 cursor-pointer transition-colors disabled:opacity-35 ${
    isDark
      ? "border-white/15 hover:bg-white/10"
      : "border-white/70 hover:bg-black/5"
  }`;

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
          <button
            type="button"
            onClick={handleUndo}
            disabled={!canUndo}
            title="Undo"
            className={toolBtn}
          >
            <ArrowUturnLeftIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={!canRedo}
            title="Redo"
            className={toolBtn}
          >
            <ArrowUturnRightIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleClear}
            title="Clear canvas"
            className={toolBtn}
          >
            <TrashIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleSaveImage}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white cursor-pointer ${
              isDark ? "bg-[#477894]" : "bg-[#12202b]"
            }`}
          >
            <ArrowDownTrayIcon className="h-3.5 w-3.5" />
            <span>Save Image</span>
          </button>
        </div>
      </div>

      {/* Palette & Brush Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          {PALETTE.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setColor(c);
                setIsEraser(false);
              }}
              aria-label={`Color ${c}`}
              style={{ backgroundColor: c }}
              className={`h-6 w-6 rounded-full border cursor-pointer transition-transform ${
                !isEraser && color === c
                  ? "scale-125 ring-2 ring-[#12202b] ring-offset-2"
                  : "border-black/20"
              }`}
            />
          ))}
          <button
            type="button"
            onClick={() => setIsEraser((e) => !e)}
            className={`ml-2 rounded-xl border px-3 py-1 text-xs font-medium cursor-pointer ${
              isEraser
                ? isDark
                  ? "bg-white text-black border-white"
                  : "bg-black text-white border-black"
                : isDark
                  ? "border-white/15"
                  : "border-white/70"
            }`}
          >
            Eraser
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] opacity-60">Brush:</span>
          {BRUSH_SIZES.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setBrushSize(sz)}
              className={`flex h-7 w-7 items-center justify-center rounded-lg border cursor-pointer ${
                brushSize === sz
                  ? "border-[#12202b] bg-[#12202b]/15"
                  : isDark
                    ? "border-white/15"
                    : "border-white/70"
              }`}
            >
              <span
                className="rounded-full bg-current"
                style={{ width: Math.min(16, sz + 2), height: Math.min(16, sz + 2) }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Digital Canvas */}
      <div
        className={`h-[360px] w-full overflow-hidden rounded-2xl border ${
          isDark ? "border-white/15" : "border-white/70"
        }`}
      >
        <canvas
          ref={canvasRef}
          onPointerDown={startStroke}
          onPointerMove={moveStroke}
          onPointerUp={endStroke}
          onPointerLeave={endStroke}
          className="h-full w-full touch-none cursor-crosshair"
        />
      </div>
    </div>
  );
}
