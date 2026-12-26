"use client";

import { motion } from "framer-motion";

interface DocCardProps {
  title: string;
  tag: string;
  className?: string;
  delay?: number;
  floatY?: number;
}

function FloatingHolographicCard({
  title,
  tag,
  className = "",
  delay = 0,
  floatY = 12,
}: DocCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: [0.45, 0.78, 0.45],
        y: [0, -floatY, 0],
      }}
      transition={{
        opacity: { duration: 6, repeat: Infinity, delay, ease: "easeInOut" },
        y: { duration: 7, repeat: Infinity, delay, ease: "easeInOut" },
      }}
      className={`pointer-events-none hidden lg:block absolute rounded-xl border border-indigo-400/20 bg-slate-900/45 px-4 py-3 backdrop-blur-md shadow-[0_0_30px_rgba(99,102,241,0.16)] ${className}`}
    >
      <div className="flex items-center justify-between gap-4 mb-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-sky-300/90">
          {tag}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_#818cf8]" />
      </div>
      <p className="text-xs font-medium text-slate-200/90 mb-2">{title}</p>
      <div className="space-y-1.5">
        <div className="h-1 w-28 rounded-full bg-indigo-400/25" />
        <div className="h-1 w-20 rounded-full bg-purple-400/20" />
        <div className="h-1 w-24 rounded-full bg-sky-400/20" />
      </div>
    </motion.div>
  );
}

export function HolographicDocs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle Scales-of-Justice geometric watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-[0.06]"
        fill="none"
      >
        <circle
          cx="200"
          cy="200"
          r="175"
          stroke="url(#justiceGrad)"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <line
          x1="200"
          y1="72"
          x2="200"
          y2="318"
          stroke="url(#justiceGrad)"
          strokeWidth="2"
        />
        <line
          x1="108"
          y1="118"
          x2="292"
          y2="118"
          stroke="url(#justiceGrad)"
          strokeWidth="2"
        />
        <line
          x1="152"
          y1="318"
          x2="248"
          y2="318"
          stroke="url(#justiceGrad)"
          strokeWidth="2.5"
        />
        {/* Left & Right Scale Arms */}
        <path
          d="M116 118 L92 195 H140 Z"
          stroke="url(#justiceGrad)"
          strokeWidth="1.5"
        />
        <path
          d="M284 118 L260 195 H308 Z"
          stroke="url(#justiceGrad)"
          strokeWidth="1.5"
        />
        <circle cx="200" cy="72" r="8" stroke="url(#justiceGrad)" strokeWidth="1.8" />
        <defs>
          <linearGradient id="justiceGrad" x1="0" y1="0" x2="400" y2="400">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
        </defs>
      </svg>

      {/* Floating Holographic Legal Documents */}
      <FloatingHolographicCard
        tag="Clause Review"
        title="Master Service Agreement"
        className="left-[5%] top-[22%]"
        delay={0}
        floatY={14}
      />
      <FloatingHolographicCard
        tag="Case Brief"
        title="Indemnity & Liability"
        className="right-[6%] top-[20%]"
        delay={1.4}
        floatY={10}
      />
      <FloatingHolographicCard
        tag="Compliance"
        title="NDA Verification"
        className="left-[8%] bottom-[22%]"
        delay={0.8}
        floatY={12}
      />
      <FloatingHolographicCard
        tag="Draft Ready"
        title="Counsel Summary"
        className="right-[8%] bottom-[24%]"
        delay={2.1}
        floatY={15}
      />
    </div>
  );
}
