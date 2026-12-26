"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  PhoneArrowUpRightIcon,
  SparklesIcon,
  ChatBubbleLeftRightIcon,
  BuildingLibraryIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import { LegalScaleArtwork } from "@/components/landing/LegalScaleArtwork";
import { AppNavbar } from "@/components/shared/AppNavbar";

const capabilities = [
  {
    agent: "Voice System",
    title: "Call Answering As A System",
    description:
      "Automated, intelligent client call handling that logs inquiries and case context effortlessly.",
    icon: PhoneArrowUpRightIcon,
    href: "/caas",
  },
  {
    agent: "JAYBEE Brain",
    title: "Proactive Intelligence",
    description:
      "Anticipates your next legal step, flags risks early, and prepares briefs before you even ask.",
    icon: SparklesIcon,
    href: "/proactive-intelligence",
  },
  {
    agent: "Anywhere Access",
    title: "Operate App Even Through WhatsApp",
    description:
      "Upload documents, check matter status, and command JAYBEE directly from WhatsApp.",
    icon: ChatBubbleLeftRightIcon,
    href: "/whatsapp",
  },
  {
    agent: "Live Courts",
    title: "Case Intelligence With Court Display Boards",
    description:
      "Real-time case tracking synced with live court display boards and hearing alerts.",
    icon: BuildingLibraryIcon,
    href: "/court-intelligence",
  },
];

interface HomeSectionProps {
  isDark: boolean;
  onStart?: () => void;
  onToggleTheme?: () => void;
}

export function HomeSection({
  isDark,
  onStart,
  onToggleTheme,
}: HomeSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });

  const handleStart = () => {
    if (onStart) {
      onStart();
    }
  };

  const emerge = (delay: number) => ({
    hidden: { opacity: 0, scale: 0.9, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 1.35,
        delay,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  });

  return (
    <section
      ref={sectionRef}
      id="home-section"
      aria-label="JAYBEE Home"
      className={`relative min-h-screen w-full flex flex-col justify-between overflow-hidden border-t px-6 py-8 transition-colors duration-300 ${
        isDark
          ? "bg-[#101110] text-[#f3f2ec] border-[#2a2b28]"
          : "bg-[#f5f4ee] text-[#191a18] border-[#e4e1d6]"
      }`}
    >
      {/* Left & Right Advocate Scales of Justice Drawings */}
      <LegalScaleArtwork
        side="left"
        isDark={isDark}
        className="hidden xl:block absolute left-3 xl:left-5 2xl:left-12 top-1/2 -translate-y-1/2 w-[145px] xl:w-[180px] 2xl:w-[255px] z-0 opacity-85"
      />
      <LegalScaleArtwork
        side="right"
        isDark={isDark}
        className="hidden xl:block absolute right-3 xl:right-5 2xl:right-12 top-1/2 -translate-y-1/2 w-[145px] xl:w-[180px] 2xl:w-[255px] z-0 opacity-85"
      />

      {/* Navigation Bar */}
      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={emerge(0)}
        className="relative z-10 w-full"
      >
        <AppNavbar isDark={isDark} onToggleTheme={onToggleTheme} />
      </motion.div>

      {/* Main Home Content (materializes out of nowhere) */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-5xl py-16 text-center">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={emerge(0.22)}
        >
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-widest uppercase mb-6 ${
              isDark
                ? "border-white/20 text-white/80"
                : "border-black/15 text-black/75"
            }`}
          >
            Feel Our Super Intelligence
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.08]">
            Don&apos;t Ask. It Already Understands.
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={emerge(0.48)}
        >
          <p
            className={`mt-5 text-base sm:text-lg max-w-2xl mx-auto ${
              isDark ? "text-white/70" : "text-black/65"
            }`}
          >
            Spend less time managing legal paperwork and more time focused on
            your actual work.
          </p>

          {/* Primary Action: START */}
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              data-tour="start-btn"
              onClick={handleStart}
              className={`group inline-flex items-center gap-3 rounded-2xl px-10 py-4 text-base font-semibold tracking-wider text-white transition-all duration-200 hover:scale-[1.03] active:scale-[0.99] cursor-pointer shadow-sm ${
                isDark
                  ? "bg-[#1f7a58] hover:bg-[#196649]"
                  : "bg-[#156145] hover:bg-[#114f38]"
              }`}
            >
              <span>START</span>
              <ArrowRightIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        {/* 4 Clean Capability Pillars */}
        <div
          id="capabilities"
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left"
        >
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.title}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={emerge(0.7 + idx * 0.14)}
                className={`rounded-2xl border p-6 flex flex-col justify-between transition-colors duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "bg-[#181917] border-[#2a2b28] hover:border-[#1f7a58]"
                    : "bg-[#fbfaf6] border-[#e4e1d6] hover:border-[#156145]"
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${
                        isDark
                          ? "border-white/20 text-white"
                          : "border-black/15 text-black"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                        isDark ? "text-white/50" : "text-black/50"
                      }`}
                    >
                      {cap.agent}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold tracking-tight">
                    {cap.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isDark ? "text-white/65" : "text-black/65"
                    }`}
                  >
                    {cap.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-current/10">
                  {cap.href ? (
                    <Link
                      href={cap.href}
                      className={`group/btn inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                        isDark
                          ? "text-[#3ca37c] hover:text-white"
                          : "text-[#156145] hover:text-[#114f38]"
                      }`}
                    >
                      <span>Experience It</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={handleStart}
                      className={`group/btn inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        isDark
                          ? "text-[#3ca37c] hover:text-white"
                          : "text-[#156145] hover:text-[#114f38]"
                      }`}
                    >
                      <span>Experience It</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Editorial USP Quote below the 4 cards (dark text, no dark box) */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={emerge(1.25)}
          className="mt-10 text-center"
        >
          <p
            className={`font-editorial text-xl sm:text-2xl font-normal tracking-tight ${
              isDark ? "text-[#f3f2ec]" : "text-[#191a18]"
            }`}
          >
            &ldquo;Everything in one place &mdash; that&apos;s what we are all
            about.&rdquo;
          </p>
        </motion.div>
      </div>

      {/* Minimal Footer */}
      <footer
        id="about"
        className={`relative z-10 mx-auto w-full max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 border-t pt-6 text-xs ${
          isDark
            ? "border-white/15 text-white/55"
            : "border-black/10 text-black/55"
        }`}
      >
        <span>AdvocatePro &mdash; Powered by JAYBEE AI</span>
        <span>Built for clarity, speed, and legal precision.</span>
      </footer>
    </section>
  );
}
