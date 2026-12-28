"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { StarIcon } from "@heroicons/react/24/solid";
import {
  ChatBubbleBottomCenterTextIcon,
  StarIcon as StarOutlineIcon,
} from "@heroicons/react/24/outline";

interface Testimonial {
  name: string;
  role: string;
  court: string;
  featureUsed: string;
  rating: 3 | 5;
  quote: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Adv. Raghavendra Nair",
    role: "Senior Litigation Counsel",
    court: "Madras High Court",
    featureUsed: "Proactive Intelligence",
    rating: 5,
    initials: "RN",
    quote:
      "I uploaded a 90-page commercial lease dispute before stepping into court. By the time I opened my desk, JAYBEE had already drafted the client mail, flagged two hidden indemnity traps, and built my hearing checklist.",
  },
  {
    name: "Adv. Meera Deshmukh",
    role: "Managing Partner",
    court: "Bombay High Court",
    featureUsed: "Call Answering (CAAS)",
    rating: 5,
    initials: "MD",
    quote:
      "During back-to-back afternoon hearings, I used to miss at least five urgent client calls. JAYBEE's CAAS answers professionally, captures the exact matter context, and briefs me the second I step out.",
  },
  {
    name: "Adv. Siddharth Kulkarni",
    role: "Independent Practitioner",
    court: "Delhi High Court",
    featureUsed: "Live Court Boards",
    rating: 5,
    initials: "SK",
    quote:
      "The live court display board sync is a lifesaver. Getting an early alert when Hall 14 moved from item #14 to #17 meant I walked in calm and prepared instead of sprinting through corridors.",
  },
  {
    name: "Adv. Ananya Chatterjee",
    role: "Corporate & Arbitration Counsel",
    court: "Calcutta High Court",
    featureUsed: "WhatsApp Access",
    rating: 5,
    initials: "AC",
    quote:
      "Being able to send a notice photo on WhatsApp between client meetings and immediately see the structured summary and next-hearing brief inside my Workspace feels genuinely ahead of its time.",
  },
  {
    name: "Adv. Vikramaditya Rao",
    role: "Civil & Property Litigator",
    court: "City Civil Court, Bengaluru",
    featureUsed: "JAYBEE Workspace",
    rating: 5,
    initials: "VR",
    quote:
      "Unlike generic chatbots where you have to keep prompting, JAYBEE already understands the rhythm of Indian litigation. Everything — mail, summary, tasks, and court status — sits in one calm place.",
  },
  {
    name: "Adv. Kavitha Subramanian",
    role: "Family & Appellate Advocate",
    court: "District & Sessions Court",
    featureUsed: "Stress Buster",
    rating: 5,
    initials: "KS",
    quote:
      "After a grueling cross-examination, taking two minutes inside the Workspace's Breathing Exercise and Lantern Release without losing my open case drafts actually helps me reset before the next matter.",
  },
  {
    name: "Adv. Harshvardhan Menon",
    role: "Insolvency & NCLT Counsel",
    court: "NCLT Mumbai Bench",
    featureUsed: "Suggestion · Document Analysis",
    rating: 3,
    initials: "HM",
    quote:
      "JAYBEE summarizes 200-page resolution plans well, though I'd love an option to export the extracted financial covenants directly into an Excel table for NCLT filings.",
  },
  {
    name: "Adv. Priyaankita Verma",
    role: "Criminal & Bail Litigator",
    court: "High Court of Judicature at Allahabad",
    featureUsed: "Suggestion · Regional OCR",
    rating: 3,
    initials: "PV",
    quote:
      "The chronology builder is helpful for bail mentions. Adding stronger handwritten Hindi/regional FIR scan recognition would make it even more reliable for trial court bundles.",
  },
  {
    name: "Adv. Devraj Deshpande",
    role: "Chambers Head",
    court: "Karnataka High Court",
    featureUsed: "Suggestion · Chambers Sync",
    rating: 3,
    initials: "DD",
    quote:
      "Good single-advocate workspace, though our chambers would benefit from role-based junior access and customizable court-board alert lead times (e.g., 5 items ahead instead of 2).",
  },
];

interface TestimonialsSectionProps {
  isDark: boolean;
}

export function TestimonialsSection({ isDark }: TestimonialsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });

  const emerge = (delay: number) => ({
    hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  });

  return (
    <section
      ref={sectionRef}
      id="testimonials-section"
      aria-label="Advocate Testimonials"
      className={`relative w-full border-t px-6 py-20 transition-colors duration-300 ${
        isDark
          ? "bg-transparent text-[#edf3f7] border-white/15"
          : "bg-transparent text-[#12202b] border-white/70"
      }`}
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={emerge(0)}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] mb-5 ${
              isDark
                ? "border-[#477894]/50 bg-[#477894]/15 text-[#7fb8db]"
                : "border-[#12202b]/30 bg-[#12202b]/10 text-[#12202b]"
            }`}
          >
            <ChatBubbleBottomCenterTextIcon className="h-3.5 w-3.5" />
            Trusted by Advocates
          </span>

          <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-tight leading-[1.1]">
            What Advocates Say About JAYBEE
          </h2>
          <p
            className={`mt-4 text-sm sm:text-base ${
              isDark ? "text-white/65" : "text-black/65"
            }`}
          >
            Real stories from practitioners using AdvocatePro across High
            Courts, trial benches, and chambers.
          </p>
        </motion.div>

        {/* 6 Positive Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.name}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={emerge(0.12 + idx * 0.08)}
              className={`rounded-2xl border p-6 flex flex-col justify-between transition-colors duration-300 hover:-translate-y-1 ${
                isDark
                  ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15 hover:border-[#477894]"
                  : "bg-white/95 backdrop-blur-xl border-white/70 hover:border-[#12202b]"
              }`}
            >
              <div>
                {/* Star Row + Feature Tag */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, sIdx) =>
                      sIdx < item.rating ? (
                        <StarIcon
                          key={sIdx}
                          className={`h-3.5 w-3.5 ${
                            isDark ? "text-[#7fb8db]" : "text-[#12202b]"
                          }`}
                        />
                      ) : (
                        <StarOutlineIcon
                          key={sIdx}
                          className={`h-3.5 w-3.5 ${
                            isDark ? "text-white/25" : "text-black/25"
                          }`}
                        />
                      )
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
                      isDark ? "text-white/50" : "text-black/50"
                    }`}
                  >
                    {item.featureUsed}
                  </span>
                </div>

                {/* Review Quote */}
                <p
                  className={`text-xs sm:text-[13px] leading-relaxed ${
                    isDark ? "text-white/85" : "text-[#12202b]/85"
                  }`}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Reviewer Identity */}
              <div className="mt-6 pt-4 border-t border-current/10 flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white ${
                    isDark ? "bg-[#477894]" : "bg-[#12202b]"
                  }`}
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate">{item.name}</p>
                  <p
                    className={`text-[11px] truncate ${
                      isDark ? "text-white/55" : "text-black/55"
                    }`}
                  >
                    {item.role} &middot; {item.court}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
