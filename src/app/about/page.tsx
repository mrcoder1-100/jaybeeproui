"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeftIcon,
  ScaleIcon,
  BookOpenIcon,
  GlobeAsiaAustraliaIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { PageLegalArtworks } from "@/components/shared/LegalArtworkSuite";
import AccordionGallery, {
  AccordionGalleryItem,
} from "@/components/shared/AccordionGallery";

const GALLERY_ITEMS: AccordionGalleryItem[] = [
  {
    image: "/aboutuspic/about-1.jpg",
    label: "Legal Strategy — Arguments Amplified",
    alt: "AdvocatePro Legal Strategy",
  },
  {
    image: "/aboutuspic/about-2.jpg",
    label: "2.5M+ Verified Indian Judgements",
    alt: "Indian Judgements Corpus",
  },
  {
    image: "/aboutuspic/about-3.jpg",
    label: "Built for Indian Courts & Advocates",
    alt: "Indian Litigation Focus",
  },
  {
    image: "/aboutuspic/about-4.jpg",
    label: "Indian-Hosted Data Sovereignty",
    alt: "Indian Legal Infrastructure",
  },
];

const CORE_PILLARS = [
  {
    eyebrow: "Legal Strategy",
    title: "Prediction Over Administration",
    body: "Most legal tech searches and summarises. AdvocatePro models argument trees, bench pushback, and opposing counsel moves — closer to chess analysis than case management.",
    icon: ScaleIcon,
  },
  {
    eyebrow: "What We Built",
    title: "2.5M+ Indian Judgements, Live Verified",
    body: "Searches live across sci.gov.in, judgments.ecourts.gov.in, indiankanoon.org, and indiacode.nic.in with direct source links. Never cites a case from memory.",
    icon: BookOpenIcon,
  },
  {
    eyebrow: "Why India, Why Now",
    title: "50M+ Cases · 1.5M Lawyers · 22 Languages",
    body: "Built so a solo practitioner in Patna or Lucknow has the same strategic clarity as a Tier-1 Mumbai firm — eliminating information asymmetry.",
    icon: GlobeAsiaAustraliaIcon,
  },
  {
    eyebrow: "What We Believe",
    title: "Indian Legal Reasoning & Sovereignty",
    body: "Engineered from the ground up for Indian courts on Indian-hosted infrastructure — because legal data sovereignty is a precondition of trust.",
    icon: ShieldCheckIcon,
  },
];

export default function AboutPage() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      applyTheme(next);
      return next;
    });
  };

  const surface = isDark
    ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15 text-[#edf3f7]"
    : "bg-white/95 backdrop-blur-xl border-white/70 text-[#12202b]";
  const muted = isDark ? "text-white/65" : "text-[#12202b]/65";

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <PageLegalArtworks isDark={isDark} leftMotif="tome" rightMotif="ladyJustice" />
      <div className="relative z-30 mx-auto max-w-6xl px-6 pt-8">
        <AppNavbar isDark={isDark} onToggleTheme={handleToggleTheme} />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-12 space-y-12">
        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <span
            className={`inline-flex items-center rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
              isDark
                ? "border-[#477894]/50 bg-[#477894]/15 text-[#7fb8db]"
                : "border-[#12202b]/30 bg-[#12202b]/10 text-[#12202b]"
            }`}
          >
            About AdvocatePro
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-normal tracking-tight leading-[1.06]">
            Arguments Amplified.
          </h1>
          <p className={`text-sm sm:text-base leading-relaxed ${muted}`}>
            We are into{" "}
            <strong className={isDark ? "text-white" : "text-black"}>
              Legal Strategy
            </strong>
            — knowing where the argument is going, what opposing counsel will do
            next, and where the bench will push back before you walk into the
            courtroom.
          </p>
        </section>

        {/* 3D AccordionGallery with aboutuspic photos */}
        <section>
          <AccordionGallery
            items={GALLERY_ITEMS}
            defaultIndex={0}
            expandRatio={0.52}
            trigger="hover"
            accentColor="#477894"
            overlayColor="#0b0b0c"
            height={420}
            tilt={8}
          />
        </section>

        {/* Concise Core Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CORE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`rounded-3xl border p-6 space-y-3 ${surface}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#12202b] text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-55">
                    {pillar.eyebrow}
                  </span>
                </div>
                <h2 className="text-base font-semibold tracking-tight">
                  {pillar.title}
                </h2>
                <p className={`text-xs sm:text-sm leading-relaxed ${muted}`}>
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </section>

        {/* Closing Statement */}
        <section className="text-center pt-2">
          <p className="font-editorial text-xl sm:text-2xl italic">
            &ldquo;The hardest part of legal strategy is not knowing the law.
            It&apos;s knowing what happens next.&rdquo;
          </p>
        </section>
      </div>
    </main>
  );
}
