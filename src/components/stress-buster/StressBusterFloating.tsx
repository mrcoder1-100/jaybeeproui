"use client";

import { useState } from "react";
import { SparklesIcon } from "@heroicons/react/24/outline";
import { AnimatePresence, motion } from "framer-motion";
import { StressBusterHub } from "./StressBusterHub";

interface StressBusterFloatingProps {
  isDark: boolean;
}

/**
 * Small floating Stress Buster icon inside the JAYBEE Workspace.
 * Opens the relaxation space as a non-interrupting overlay so document
 * processing and workspace state remain preserved underneath.
 */
export function StressBusterFloating({ isDark }: StressBusterFloatingProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        title="Open Stress Buster Relaxation Space"
        aria-label="Open Stress Buster Relaxation Space"
        className={`fixed bottom-5 right-22 z-40 inline-flex items-center gap-2 rounded-full border px-3.5 py-2.5 text-xs font-semibold shadow-md transition-all hover:scale-105 cursor-pointer ${
          isDark
            ? "border-[#2a2b28] bg-[#181917] text-[#f3f2ec] hover:border-[#1f7a58]"
            : "border-[#e4e1d6] bg-[#fbfaf6] text-[#191a18] hover:border-[#156145]"
        }`}
      >
        <SparklesIcon className="h-4 w-4 text-[#156145] dark:text-[#3ca37c]" />
        <span className="hidden sm:inline">Stress Buster</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={`fixed inset-0 z-[55] overflow-y-auto px-6 py-8 backdrop-blur-md ${
              isDark ? "bg-[#101110]/95" : "bg-[#f5f4ee]/95"
            }`}
          >
            <StressBusterHub isDark={isDark} onClose={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
