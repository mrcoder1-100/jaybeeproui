"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { PageSideImages } from "@/components/shared/PageSideImages";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { tr, useAppLanguage } from "@/lib/transliteration";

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
  const lang = useAppLanguage();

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
      className={`relative min-h-screen w-full flex flex-col justify-between overflow-hidden border-t bg-transparent px-4 sm:px-6 py-6 sm:py-8 transition-colors duration-300 ${
        isDark
          ? "border-white/15 text-[#edf3f7]"
          : "border-white/70 text-[#12202b]"
      }`}
    >
      <PageSideImages
        isDark={isDark}
        leftSrc="/images/sides/chamber-desk.jpg"
        leftAlt="Advocate Chamber Desk"
        rightSrc="/images/blog/constitutional.jpg"
        rightAlt="Constitutional Courthouse"
        onlyAfterIntro
      />

      {/* Navigation Bar */}
      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={emerge(0)}
        className="relative z-40 w-full"
      >
        <AppNavbar isDark={isDark} onToggleTheme={onToggleTheme} />
      </motion.div>

      {/* Main Home Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-5xl py-10 sm:py-16 text-center">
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
            {tr("Feel Our Native Intelligence", lang)}
          </div>

          <h2 className="font-editorial text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.1]">
            {tr("Don't Ask. It Already Understands.", lang)}
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={emerge(0.48)}
        >
          <p
            className={`mt-4 sm:mt-5 text-sm sm:text-lg max-w-2xl mx-auto ${
              isDark ? "text-white/70" : "text-black/65"
            }`}
          >
            {tr(
              "Spend less time managing legal paperwork and more time focused on your actual work.",
              lang
            )}
          </p>

          {/* Primary Actions: Sign up (left) & START (right) */}
          <div className="mt-7 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/register"
              className={`inline-flex items-center justify-center rounded-2xl border px-6 py-3 sm:px-9 sm:py-4 text-sm sm:text-base font-semibold tracking-wide transition-all duration-200 hover:scale-[1.03] active:scale-[0.99] shadow-sm ${
                isDark
                  ? "border-white/25 bg-white/10 text-white hover:bg-white/15"
                  : "border-[#12202b]/20 bg-white/85 text-[#12202b] hover:bg-white"
              }`}
            >
              {tr("Sign up", lang)}
            </Link>

            <button
              type="button"
              data-tour="start-btn"
              onClick={handleStart}
              className={`group inline-flex items-center gap-2.5 sm:gap-3 rounded-2xl px-7 py-3 sm:px-10 sm:py-4 text-sm sm:text-base font-semibold tracking-wider text-white transition-all duration-200 hover:scale-[1.03] active:scale-[0.99] cursor-pointer shadow-sm ${
                isDark
                  ? "bg-[#5c92b3] hover:bg-[#4b7d9c]"
                  : "bg-[#477894] hover:bg-[#38627a]"
              }`}
            >
              <span>{tr("Start", lang)}</span>
              <ArrowRightIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        {/* 4 Large Stacked Capability Pillars (One Below Another) */}
        <div
          id="capabilities"
          className="mt-10 sm:mt-16 flex flex-col gap-5 sm:gap-6 text-left max-w-4xl mx-auto"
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
                className={`group grid grid-cols-1 md:grid-cols-12 rounded-2xl sm:rounded-[28px] border overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "bg-[#13222e]/90 border-[#12202b]/30 text-[#edf3f7] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
                    : "bg-white/95 border-white text-[#12202b] shadow-[0_20px_50px_rgba(5,10,25,0.22)]"
                }`}
              >
                <div className="md:col-span-6 relative h-48 sm:h-64 md:h-72 w-full overflow-hidden border-b md:border-b-0 md:border-r border-current/10">
                  <img
                    src={cap.image}
                    alt={cap.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span
                    className={`absolute top-3.5 left-3.5 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] backdrop-blur-md ${
                      isDark
                        ? "border-white/15 bg-black/65 text-white/90"
                        : "border-black/10 bg-white/95 backdrop-blur-xl/90 text-[#12202b]"
                    }`}
                  >
                    {tr(cap.agent, lang)}
                  </span>
                </div>

                <div className="md:col-span-6 p-5 sm:p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="font-editorial text-xl sm:text-2xl font-normal tracking-tight">
                      {tr(cap.title, lang)}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isDark ? "text-white/70" : "text-black/70"
                      }`}
                    >
                      {tr(cap.description, lang)}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-current/10">
                    {cap.href ? (
                      <Link
                        href={cap.href}
                        className={`group/btn inline-flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors ${
                          isDark
                            ? "text-[#7fb8db] hover:text-white"
                            : "text-[#12202b] hover:text-[#38627a]"
                        }`}
                      >
                        <span>{tr("Experience It", lang)}</span>
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={handleStart}
                        className={`group/btn inline-flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                          isDark
                            ? "text-[#7fb8db] hover:text-white"
                            : "text-[#12202b] hover:text-[#38627a]"
                        }`}
                      >
                        <span>{tr("Experience It", lang)}</span>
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
          <p className="font-editorial text-xl sm:text-2xl font-medium tracking-tight text-[#12202b] dark:text-white">
            &ldquo;Everything in one place &mdash; that&apos;s what we are all
            about.&rdquo;
          </p>
        </motion.div>
      </div>

      <SiteFooter isDark={isDark} />
    </section>
  );
}
