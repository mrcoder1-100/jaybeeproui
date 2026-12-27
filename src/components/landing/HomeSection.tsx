"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { LegalScaleArtwork } from "@/components/landing/LegalScaleArtwork";
import { AppNavbar } from "@/components/shared/AppNavbar";

const capabilities = [
  {
    agent: "Voice System",
    title: "Call Answering As A System",
    description:
      "Automated, intelligent client call handling that logs inquiries and case context effortlessly.",
    image: "/images/capabilities/caas-voice.jpg",
    href: "/caas",
  },
  {
    agent: "JAYBEE Brain",
    title: "Proactive Intelligence",
    description:
      "Anticipates your next legal step, flags risks early, and prepares briefs before you even ask.",
    image: "/images/capabilities/proactive-brain.jpg",
    href: "/proactive-intelligence",
  },
  {
    agent: "Anywhere Access",
    title: "Operate App Even Through WhatsApp",
    description:
      "Upload documents, check matter status, and command JAYBEE directly from WhatsApp.",
    image: "/images/capabilities/whatsapp-anywhere.jpg",
    href: "/whatsapp",
  },
  {
    agent: "Live Courts",
    title: "Case Intelligence With Court Display Boards",
    description:
      "Real-time case tracking synced with live court display boards and hearing alerts.",
    image: "/images/capabilities/live-courts.jpg",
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
        className="hidden xl:block absolute left-3 xl:left-5 2xl:left-12 top-[220px] w-[145px] xl:w-[180px] 2xl:w-[255px] z-0 opacity-85"
      />
      <LegalScaleArtwork
        side="right"
        isDark={isDark}
        className="hidden xl:block absolute right-3 xl:right-5 2xl:right-12 top-[220px] w-[145px] xl:w-[180px] 2xl:w-[255px] z-0 opacity-85"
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

        {/* 4 Large Stacked Capability Pillars (One Below Another) */}
        <div
          id="capabilities"
          className="mt-16 flex flex-col gap-6 text-left max-w-4xl mx-auto"
        >
          {capabilities.map((cap, idx) => {
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group grid grid-cols-1 md:grid-cols-12 rounded-3xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "bg-[#181917] border-[#2a2b28] hover:border-[#1f7a58]"
                    : "bg-[#fbfaf6] border-[#e4e1d6] hover:border-[#156145]"
                }`}
              >
                <div className="md:col-span-6 relative h-56 sm:h-64 md:h-72 w-full overflow-hidden border-b md:border-b-0 md:border-r border-current/10">
                  <img
                    src={cap.image}
                    alt={cap.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span
                    className={`absolute top-3.5 left-3.5 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] backdrop-blur-md ${
                      isDark
                        ? "border-white/15 bg-black/65 text-white/90"
                        : "border-black/10 bg-[#fbfaf6]/90 text-[#191a18]"
                    }`}
                  >
                    {cap.agent}
                  </span>
                </div>

                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="font-editorial text-xl sm:text-2xl font-normal tracking-tight">
                      {cap.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isDark ? "text-white/70" : "text-black/70"
                      }`}
                    >
                      {cap.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-current/10">
                    {cap.href ? (
                      <Link
                        href={cap.href}
                        className={`group/btn inline-flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors ${
                          isDark
                            ? "text-[#3ca37c] hover:text-white"
                            : "text-[#156145] hover:text-[#114f38]"
                        }`}
                      >
                        <span>Experience It</span>
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={handleStart}
                        className={`group/btn inline-flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                          isDark
                            ? "text-[#3ca37c] hover:text-white"
                            : "text-[#156145] hover:text-[#114f38]"
                        }`}
                      >
                        <span>Experience It</span>
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                      </button>
                    )}
                  </div>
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
