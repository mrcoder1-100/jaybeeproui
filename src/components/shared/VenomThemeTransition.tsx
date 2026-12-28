"use client";

import { motion, AnimatePresence } from "framer-motion";

interface VenomThemeTransitionProps {
  active: boolean;
  origin: { x: number; y: number };
}

// 10 organic symbiote tendrils shooting outward from the origin point
const TENDRILS = [
  { angle: 135, len: 1400, curve: 90, width: 18, delay: 0.02 },
  { angle: 155, len: 1500, curve: -110, width: 24, delay: 0.05 },
  { angle: 175, len: 1550, curve: 85, width: 22, delay: 0.03 },
  { angle: 195, len: 1450, curve: -75, width: 16, delay: 0.08 },
  { angle: 215, len: 1200, curve: 60, width: 20, delay: 0.06 },
  { angle: 115, len: 1150, curve: -80, width: 16, delay: 0.07 },
  { angle: 145, len: 1600, curve: 140, width: 12, delay: 0.1 },
  { angle: 165, len: 1650, curve: -130, width: 14, delay: 0.09 },
  { angle: 185, len: 1500, curve: 115, width: 11, delay: 0.11 },
  { angle: 205, len: 1300, curve: -95, width: 15, delay: 0.04 },
];

export function VenomThemeTransition({
  active,
  origin,
}: VenomThemeTransitionProps) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: [1, 1, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.15, times: [0, 0.78, 1], ease: "easeInOut" }}
          className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
        >
          {/* Main Symbiote Wave Spreading from Exact Click Point */}
          <motion.div
            initial={{
              clipPath: `circle(0px at ${origin.x}px ${origin.y}px)`,
            }}
            animate={{
              clipPath: `circle(165vmax at ${origin.x}px ${origin.y}px)`,
            }}
            transition={{
              duration: 0.85,
              ease: [0.32, 0, 0.2, 1],
            }}
            className="absolute inset-0 bg-transparent"
            style={{
              boxShadow: "inset 0 0 120px rgba(0,0,0,0.95)",
            }}
          />

          {/* Reaching Symbiote Tendrils Shooting Ahead of the Wave */}
          <svg
            className="absolute inset-0 h-full w-full overflow-visible"
            style={{ pointerEvents: "none" }}
          >
            {TENDRILS.map((t, idx) => {
              const rad = (t.angle * Math.PI) / 180;
              const endX = origin.x + Math.cos(rad) * t.len;
              const endY = origin.y + Math.sin(rad) * t.len;
              const midX =
                origin.x + Math.cos(rad) * (t.len * 0.5) + t.curve;
              const midY =
                origin.y + Math.sin(rad) * (t.len * 0.5) - t.curve * 0.6;

              return (
                <motion.path
                  key={idx}
                  d={`M ${origin.x} ${origin.y} Q ${midX} ${midY} ${endX} ${endY}`}
                  fill="none"
                  stroke="#090a09"
                  strokeWidth={t.width}
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.95 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: t.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              );
            })}
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
