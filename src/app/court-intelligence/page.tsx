"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BellAlertIcon,
  BuildingLibraryIcon,
  CheckCircleIcon,
  CpuChipIcon,
  DocumentTextIcon,
  SignalIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { getSavedWorkspace, StoredWorkspace } from "@/lib/workspaceStore";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { PageSideImages } from "@/components/shared/PageSideImages";

interface CourtHall {
  id: string;
  court: string;
  hall: string;
  bench: string;
  runningItem: number;
  yourItem: number | null;
  caseCode?: string;
  matter?: string;
  status: "IN SESSION" | "YOUR CASE NEXT" | "YOUR CASE ON BOARD" | "STANDBY";
}

const INITIAL_HALLS: CourtHall[] = [
  {
    id: "hc-14",
    court: "High Court",
    hall: "Court Hall 14",
    bench: "Hon'ble Justice R. Subramanian",
    runningItem: 16,
    yourItem: 18,
    caseCode: "CASE-2026-842",
    matter: "Meridian Logistics Pvt. Ltd. vs. Apex Freight",
    status: "IN SESSION",
  },
  {
    id: "cc-06",
    court: "City Civil Court",
    hall: "Court Hall 06",
    bench: "Hon'ble Judge K. Meenakshi",
    runningItem: 9,
    yourItem: 14,
    caseCode: "CS-2026-319",
    matter: "Vanguard Infra Lease Dispute",
    status: "IN SESSION",
  },
  {
    id: "cd-03",
    court: "Commercial Division",
    hall: "Hall 03",
    bench: "Hon'ble Justice S. Natarajan",
    runningItem: 22,
    yourItem: null,
    status: "STANDBY",
  },
];

export default function CourtIntelligencePage() {
  const [isDark, setIsDark] = useState(false);
  const [halls, setHalls] = useState<CourtHall[]>(INITIAL_HALLS);
  const [autoTick, setAutoTick] = useState(true);
  const [savedWorkspace, setSavedWorkspace] = useState<StoredWorkspace | null>(
    null
  );

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
    setSavedWorkspace(getSavedWorkspace());
  }, []);

  // Auto-advance Hall 14 mock item from 16 -> 17 -> 18 -> 16 for live visual demo
  useEffect(() => {
    if (!autoTick) return;
    const timer = setInterval(() => {
      setHalls((prev) =>
        prev.map((h) => {
          if (h.id !== "hc-14" || h.yourItem === null) return h;
          const nextItem = h.runningItem >= 18 ? 15 : h.runningItem + 1;
          const diff = h.yourItem - nextItem;
          return {
            ...h,
            runningItem: nextItem,
            status:
              diff === 0
                ? "YOUR CASE ON BOARD"
                : diff === 1
                  ? "YOUR CASE NEXT"
                  : "IN SESSION",
          };
        })
      );
    }, 3200);
    return () => clearInterval(timer);
  }, [autoTick]);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      applyTheme(next);
      return next;
    });
  };

  const advancePrimaryHall = () => {
    setHalls((prev) =>
      prev.map((h) => {
        if (h.id !== "hc-14" || h.yourItem === null) return h;
        const nextItem = h.runningItem >= 18 ? 15 : h.runningItem + 1;
        const diff = h.yourItem - nextItem;
        return {
          ...h,
          runningItem: nextItem,
          status:
            diff === 0
              ? "YOUR CASE ON BOARD"
              : diff === 1
                ? "YOUR CASE NEXT"
                : "IN SESSION",
        };
      })
    );
  };

  const primaryHall = halls[0];
  const itemsAway =
    primaryHall.yourItem !== null
      ? Math.max(0, primaryHall.yourItem - primaryHall.runningItem)
      : 0;

  const surface = isDark
    ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15 text-[#edf3f7]"
    : "bg-white/95 backdrop-blur-xl border-white/70 text-[#12202b]";
  const muted = isDark ? "text-white/65" : "text-[#12202b]/65";
  const subtleBg = isDark ? "bg-white/[0.04]" : "bg-white/60";

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <PageSideImages
        isDark={isDark}
        leftSrc="/images/capabilities/live-courts.jpg"
        leftAlt="Live Court Display Board"
        rightSrc="/images/sides/indian-high-court.jpg"
        rightAlt="High Court Architecture"
      />
      <div className="relative z-30 mx-auto max-w-6xl px-4 sm:px-6 pt-6 sm:pt-8">
        <AppNavbar isDark={isDark} onToggleTheme={handleToggleTheme} />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-10 sm:space-y-12">
        {/* Hero & Concept Explanation */}
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] ${
              isDark
                ? "border-[#477894]/50 bg-[#477894]/15 text-[#7fb8db]"
                : "border-[#12202b]/30 bg-[#12202b]/10 text-[#12202b]"
            }`}
          >
            <SignalIcon className="h-3.5 w-3.5 animate-pulse" />
            <span>Live Courts &middot; Case Intelligence</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight leading-[1.08]">
            Case Intelligence With Court Display Boards
          </h1>

          <p className={`text-sm sm:text-base leading-relaxed ${muted}`}>
            Even when you are arguing in another court hall or preparing briefs
            in chambers, JAYBEE watches live court display boards for you,
            tracks which item number is currently running, triggers early
            hearing alerts, and syncs everything directly into your{" "}
            <strong className={isDark ? "text-white" : "text-black"}>
              AdvocatePro Workspace
            </strong>
            .
          </p>

          <div className="pt-2 flex justify-center">
            <Link
              href="/court-intelligence/signup"
              className={`inline-flex items-center gap-2 rounded-2xl px-7 py-3 text-sm font-semibold text-white transition-all hover:scale-[1.02] shadow-sm ${
                isDark
                  ? "bg-[#5c92b3] hover:bg-[#4b7d9c]"
                  : "bg-[#477894] hover:bg-[#38627a]"
              }`}
            >
              <span>Sign up</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Visual Concept Pipeline: Court Board -> JAYBEE -> Workspace */}
        <section className={`rounded-3xl border p-6 sm:p-8 ${surface}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-60">
                How It Works Visually
              </p>
              <h2 className="text-lg font-semibold mt-0.5">
                Live Court Display Sync &rarr; AI Intelligence &rarr; Your
                Workspace
              </h2>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                isDark
                  ? "bg-[#477894]/20 text-[#7fb8db]"
                  : "bg-[#12202b]/10 text-[#12202b]"
              }`}
            >
              <CheckCircleIcon className="h-4 w-4" />
              <span>Linked to Workspace</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {/* Step 1 */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className={`rounded-2xl border p-5 flex flex-col justify-between ${subtleBg} ${
                isDark ? "border-white/10" : "border-black/10"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#12202b] text-white">
                    <BuildingLibraryIcon className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest opacity-60">
                    Step 01
                  </span>
                </div>
                <h3 className="text-sm font-semibold">
                  1. Live Court Display Feed
                </h3>
                <p className={`text-xs mt-1.5 leading-relaxed ${muted}`}>
                  Reads real-time item numbers across Court Halls (e.g., Hall 14
                  currently at Item #{primaryHall.runningItem}).
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-current/10 text-[11px] font-mono flex items-center justify-between">
                <span>Hall 14 Feed</span>
                <span className="text-[#477894] font-semibold">LIVE</span>
              </div>
            </motion.div>

            {/* Step 2 */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className={`rounded-2xl border p-5 flex flex-col justify-between ${subtleBg} ${
                isDark ? "border-white/10" : "border-black/10"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#12202b] text-white">
                    <BellAlertIcon className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest opacity-60">
                    Step 02
                  </span>
                </div>
                <h3 className="text-sm font-semibold">
                  2. JAYBEE Smart Alerts
                </h3>
                <p className={`text-xs mt-1.5 leading-relaxed ${muted}`}>
                  Calculates queue speed, matches your case ({primaryHall.caseCode}
                  ), and alerts you when your item is 2&ndash;3 slots away.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-current/10 text-[11px] font-mono flex items-center justify-between">
                <span>Queue Distance</span>
                <span className="font-semibold">
                  {itemsAway === 0
                    ? "ON BOARD NOW"
                    : `${itemsAway} item${itemsAway > 1 ? "s" : ""} away`}
                </span>
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className={`rounded-2xl border p-5 flex flex-col justify-between ${
                isDark
                  ? "border-[#477894]/50 bg-[#477894]/10"
                  : "border-[#12202b]/35 bg-[#12202b]/[0.06]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#12202b] text-white">
                    <CpuChipIcon className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest opacity-70">
                    Step 03 &middot; Synced
                  </span>
                </div>
                <h3 className="text-sm font-semibold">
                  3. Linked Inside Workspace
                </h3>
                <p className={`text-xs mt-1.5 leading-relaxed ${muted}`}>
                  Whenever you upload a document, the{" "}
                  <strong>Live Court</strong> tab in your Workspace updates with
                  the display board, hearing alerts &amp; brief.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-current/10 text-[11px] font-semibold flex items-center justify-between">
                <span>
                  {savedWorkspace
                    ? `Doc: ${savedWorkspace.fileName}`
                    : "Workspace Ready"}
                </span>
                <Link
                  href="/workspace"
                  className={`inline-flex items-center gap-1 ${
                    isDark ? "text-[#7fb8db]" : "text-[#12202b]"
                  }`}
                >
                  <span>View</span>
                  <ArrowRightIcon className="h-3 w-3" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Live Simulated Court Display Board + Workspace Link Panel */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 cols: Live Court Display Board */}
          <div className={`lg:col-span-7 h-full flex flex-col rounded-3xl border overflow-hidden ${surface}`}>
            <div
              className={`px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
                isDark
                  ? "border-white/15 bg-[#091118]"
                  : "border-white/70 bg-white/60"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
                <h3 className="text-sm font-semibold">
                  Live Court Display Board (Interactive Mock)
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoTick((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                    isDark
                      ? "border-white/20 hover:bg-white/10"
                      : "border-black/15 bg-white hover:bg-black/5"
                  }`}
                >
                  {autoTick ? "Pause Auto-Sync" : "Resume Auto-Sync"}
                </button>
                <button
                  type="button"
                  onClick={advancePrimaryHall}
                  className="rounded-lg bg-[#12202b] hover:bg-[#38627a] text-white px-2.5 py-1 text-[11px] font-semibold cursor-pointer"
                >
                  Next Item &rarr;
                </button>
              </div>
            </div>

            <div className="p-5 space-y-3">
              {halls.map((hall) => {
                const isYourTurn = hall.status === "YOUR CASE ON BOARD";
                const isYourNext = hall.status === "YOUR CASE NEXT";
                return (
                  <div
                    key={hall.id}
                    className={`rounded-2xl border p-4 transition-all ${
                      isYourTurn
                        ? isDark
                          ? "border-emerald-400 bg-emerald-500/15"
                          : "border-[#12202b] bg-[#12202b]/10"
                        : isYourNext
                          ? isDark
                            ? "border-amber-400/60 bg-amber-500/10"
                            : "border-amber-500/60 bg-amber-500/10"
                          : isDark
                            ? "border-white/10 bg-white/[0.02]"
                            : "border-black/10 bg-white"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold">
                            {hall.court} &middot; {hall.hall}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                              isYourTurn
                                ? "bg-[#12202b] text-white"
                                : isYourNext
                                  ? "bg-amber-500 text-black"
                                  : isDark
                                    ? "bg-white/10 text-white/75"
                                    : "bg-black/5 text-black/70"
                            }`}
                          >
                            {hall.status}
                          </span>
                        </div>
                        <p className={`text-[11px] mt-0.5 ${muted}`}>
                          {hall.bench}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 text-right">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider opacity-55">
                            Now Running
                          </p>
                          <p className="text-lg font-bold font-mono">
                            #{hall.runningItem}
                          </p>
                        </div>
                        {hall.yourItem !== null && (
                          <div className="border-l border-current/15 pl-4">
                            <p className="text-[10px] uppercase tracking-wider opacity-55">
                              Your Item
                            </p>
                            <p
                              className={`text-lg font-bold font-mono ${
                                isDark ? "text-[#7fb8db]" : "text-[#12202b]"
                              }`}
                            >
                              #{hall.yourItem}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {hall.caseCode && (
                      <div className="mt-3 pt-2.5 border-t border-current/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span>
                          <strong>{hall.caseCode}</strong> &mdash; {hall.matter}
                        </span>
                        <span className={`inline-flex items-center gap-1 text-[11px] ${muted}`}>
                          <ClockIcon className="h-3.5 w-3.5" />
                          {hall.yourItem === hall.runningItem
                            ? "Called in Court Now"
                            : `${Math.max(0, (hall.yourItem ?? 0) - hall.runningItem)} items ahead`}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 5 cols: Linked Workspace Preview */}
          <div className={`lg:col-span-5 h-full flex flex-col justify-between rounded-3xl border p-6 gap-5 ${surface}`}>
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-60">
                    Workspace Integration
                  </p>
                  <h3 className="text-lg font-semibold mt-0.5">
                    Connected to Your AI Workspace
                  </h3>
                </div>
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#12202b] text-white shrink-0">
                  <DocumentTextIcon className="h-4 w-4" />
                </div>
              </div>

              <p className={`text-xs leading-relaxed ${muted}`}>
                When you upload a legal document in JAYBEE chat, your 60:40
                Workspace automatically creates a{" "}
                <strong>Live Court</strong> tab synced with this display board.
              </p>

              <div
                className={`rounded-2xl border p-4 space-y-3 text-xs ${subtleBg} ${
                  isDark ? "border-white/10" : "border-black/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Workspace Sync Status</span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#477894]">
                    <span className="h-2 w-2 rounded-full bg-[#477894]" />
                    Active Link
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-current/10">
                  <span className={muted}>Linked Document</span>
                  <span className="font-medium truncate max-w-[190px]">
                    {savedWorkspace
                      ? savedWorkspace.fileName
                      : "Meridian_Lease_Agreement.pdf (Mock)"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={muted}>Synced Case ID</span>
                  <span className="font-mono font-semibold">CASE-2026-842</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={muted}>Next Hearing Alert</span>
                  <span>28 Dec 2026 &middot; 10:30 AM</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <Link
                href="/workspace"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#12202b] hover:bg-[#38627a] text-white px-4 py-2.5 text-xs font-semibold transition-colors"
              >
                <span>Open Workspace</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/#home-section"
                className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors ${
                  isDark
                    ? "border-white/20 hover:bg-white/10"
                    : "border-black/15 bg-white hover:bg-black/5"
                }`}
              >
                <span>Upload a Document</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
