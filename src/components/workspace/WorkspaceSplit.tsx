"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeftIcon,
  ArrowsPointingOutIcon,
  ArrowsPointingInIcon,
  ArrowUpTrayIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  ClipboardDocumentListIcon,
  FolderOpenIcon,
  PrinterIcon,
  ArrowDownTrayIcon,
  CheckCircleIcon,
  SparklesIcon,
  XMarkIcon,
  MagnifyingGlassIcon,
  HomeIcon,
  BriefcaseIcon,
  ClockIcon,
  CpuChipIcon,
  MicrophoneIcon,
  StopIcon,
  BuildingLibraryIcon,
  BellAlertIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useVoiceInput } from "@/hooks/useVoiceInput";
import { saveWorkspace } from "@/lib/workspaceStore";
import { MicWaveformButton } from "@/components/shared/MicWaveformButton";

export interface WorkspaceMessage {
  id: string;
  sender: "jaybee" | "user";
  text: string;
  fileName?: string;
}

type WorkTab = "mail" | "summary" | "documents" | "tasks" | "court";
type ExpandMode = "split" | "work" | "chat";

interface WorkspaceSplitProps {
  fileName: string;
  isDark: boolean;
  initialMessages: WorkspaceMessage[];
  onUploadMore: (file: File) => void;
  onBackToHome?: () => void;
  alreadyCompleted?: boolean;
}

const PROCESSING_STEPS = [
  "Reading & extracting document structure...",
  "Analysing legal clauses & obligations...",
  "Drafting client correspondence & summary...",
  "Organising advocate brief & action items...",
];

export function WorkspaceSplit({
  fileName,
  isDark,
  initialMessages,
  onUploadMore,
  onBackToHome,
  alreadyCompleted = false,
}: WorkspaceSplitProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<WorkTab>("mail");
  const [expandMode, setExpandMode] = useState<ExpandMode>("split");
  const [isProcessing, setIsProcessing] = useState(!alreadyCompleted);
  const [stepIndex, setStepIndex] = useState(alreadyCompleted ? 3 : 0);
  const [pricingPopup, setPricingPopup] = useState<"hidden" | "ask" | "declined">("hidden");
  const [messages, setMessages] = useState<WorkspaceMessage[]>(initialMessages);
  const [chatInput, setChatInput] = useState("");
  const { isListening, supported: micSupported, toggleListening, stopListening } =
    useVoiceInput((text) => setChatInput(text));
  const [tasks, setTasks] = useState([
    {
      id: "t1",
      label: `Extracted & indexed structure from ${fileName}`,
      completed: true,
    },
    {
      id: "t2",
      label: "Flagged uncapped liability risk in Clause 8.2",
      completed: true,
    },
    {
      id: "t3",
      label: "Drafted client correspondence & executive summary",
      completed: true,
    },
    {
      id: "t4",
      label: "Confirm liability cap amendment in Clause 8.2 with client",
      completed: false,
    },
    {
      id: "t5",
      label: "Verify signatory authority & stamp duty applicability",
      completed: false,
    },
    {
      id: "t6",
      label: "Dispatch redlined draft & cover email to opposing counsel",
      completed: false,
    },
    {
      id: "t7",
      label: "Log executed copy under My Cases → Active Contracts",
      completed: false,
    },
  ]);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const completedTasks = tasks.filter((t) => t.completed);
  const pendingTasks = tasks.filter((t) => !t.completed);
  const [mailDraft, setMailDraft] = useState(
    `Subject: Legal Review & Observations — ${fileName}\n\nDear Client,\n\nI have completed a preliminary legal review of "${fileName}". Overall, the agreement structure is sound; however, I recommend tightening the limitation of liability cap, clarifying the termination notice period (30 days written notice), and confirming governing law jurisdiction.\n\nPlease find the detailed executive summary and clause-by-clause notes attached. Let me know if you would like me to dispatch the revised redline to opposing counsel.\n\nWarm regards,\nAdvocate Desk · Prepared with JAYBEE`
  );

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // AI working effect for ~11 seconds, then 5 seconds later show pricing pop-up notification
  useEffect(() => {
    if (alreadyCompleted) {
      setIsProcessing(false);
      setStepIndex(3);
      return;
    }

    setIsProcessing(true);
    setStepIndex(0);
    setPricingPopup("hidden");

    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setStepIndex(1), 2750),
      setTimeout(() => setStepIndex(2), 5500),
      setTimeout(() => setStepIndex(3), 8250),
      setTimeout(() => {
        setIsProcessing(false);
        setMessages((prev) => {
          const next: WorkspaceMessage[] = [
            ...prev,
            {
              id: `done-${Date.now()}`,
              sender: "jaybee",
              text: "I've completed your work and arranged everything the way you want. If you'd like any changes, feel free to ask.",
            },
          ];
          saveWorkspace({ fileName, messages: next, completed: true });
          return next;
        });
      }, 11000),
      setTimeout(() => {
        setPricingPopup("ask");
      }, 16000),
    ];

    return () => timers.forEach(clearTimeout);
  }, [fileName, alreadyCompleted]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendChat = (overrideText?: string) => {
    stopListening();
    const trimmed = (overrideText ?? chatInput).trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: trimmed },
    ]);
    if (!overrideText) setChatInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `j-${Date.now()}`,
          sender: "jaybee",
          text: `Updated your ${activeTab} draft based on "${trimmed}". You can review or edit it directly on the left.`,
        },
      ]);
      if (activeTab === "mail") {
        setMailDraft((prev) => `${prev}\n\n[Updated Note: ${trimmed}]`);
      }
    }, 550);
  };

  const handleDownloadAll = () => {
    const content = `ADVOCATEPRO (POWERED BY JAYBEE) — ADVOCATE WORKSPACE OUTPUT\nSource File: ${fileName}\n\n--- MAIL DRAFT ---\n${mailDraft}\n\n--- EXECUTIVE SUMMARY ---\n• Document: ${fileName}\n• Key Obligations: Confidentiality, Indemnity, 30-day Termination Notice\n• Risk Flags: Uncapped consequential damages in Clause 8.2 (Recommend capping at 12 months fees)\n`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `AdvocatePro-${fileName.replace(/\.[^/.]+$/, "")}-Brief.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const surface = isDark
    ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15 text-[#edf3f7]"
    : "bg-white/95 backdrop-blur-xl border-white/70 text-[#12202b]";

  const mutedText = isDark ? "text-white/60" : "text-[#12202b]/60";
  const subtleBg = isDark ? "bg-white/[0.04]" : "bg-white/60";
  const greenBtn = isDark
    ? "bg-[#477894] hover:bg-[#38627a] text-white"
    : "bg-[#12202b] hover:bg-[#38627a] text-white";

  const tabs: { id: WorkTab; label: string; icon: typeof EnvelopeIcon }[] = [
    { id: "mail", label: "Mail", icon: EnvelopeIcon },
    { id: "summary", label: "Summary", icon: DocumentTextIcon },
    { id: "documents", label: "Other Documents", icon: FolderOpenIcon },
    { id: "tasks", label: "Other Tasks", icon: ClipboardDocumentListIcon },
    { id: "court", label: "Live Court", icon: BuildingLibraryIcon },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className={`min-h-screen w-full flex transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      {/* Hidden file input for Upload More Files */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.txt"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onUploadMore(f);
        }}
        className="hidden"
      />

      {/* Left Dark Sidebar (Sloreca-inspired) */}
      <aside className="hidden md:flex w-52 shrink-0 flex-col justify-between bg-[#0d1720] text-[#e8e7e1] border-r border-white/10 p-4">
        <div>
          <div className="px-2 py-2 mb-5">
            <span className="text-sm font-semibold tracking-wide text-white">
              Advocate<span className="text-[#60a5fa]">Pro</span>
            </span>
            <p className="text-[10px] text-white/45 mt-0.5">
              Powered by JAYBEE
            </p>
          </div>

          <nav className="space-y-1 text-xs">
            <button
              type="button"
              onClick={onBackToHome}
              className="w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-white/70 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <HomeIcon className="h-4 w-4" />
              <span>Home</span>
            </button>
            <div className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 bg-[#12202b]/25 text-[#7fb8db] font-medium">
              <CpuChipIcon className="h-4 w-4" />
              <span>AI Workspace</span>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("documents")}
              className="w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-white/70 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <FolderOpenIcon className="h-4 w-4" />
              <span>My Files</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("tasks")}
              className="w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-white/70 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <BriefcaseIcon className="h-4 w-4" />
              <span>My Cases</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("court")}
              className="w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-white/70 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <BuildingLibraryIcon className="h-4 w-4" />
              <span>Live Courts</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("summary")}
              className="w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-white/70 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <ClockIcon className="h-4 w-4" />
              <span>Activity</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("tasks")}
              className="w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-white/70 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <ClipboardDocumentListIcon className="h-4 w-4 text-[#7fb8db]" />
                <span>Tasks</span>
              </span>
              <span className="rounded-full bg-[#12202b]/40 px-1.5 py-0.5 text-[10px] font-semibold text-[#7fb8db]">
                {completedTasks.length}/{tasks.length}
              </span>
            </button>
          </nav>
        </div>

        <div className="border-t border-white/10 pt-3 px-2 flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#12202b] text-[11px] font-bold text-white">
            A
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-white truncate">Advocate</p>
            <p className="text-[10px] text-white/45 truncate">JAYBEE Active</p>
          </div>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Search & Action Header */}
        <header
          className={`border-b px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 ${
            isDark ? "border-white/15 bg-[#091118]" : "border-white/70 bg-transparent"
          }`}
        >
          <div className="flex items-center gap-3 flex-1 min-w-[200px] max-w-md">
            <div
              className={`flex-1 flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs ${
                isDark
                  ? "border-white/15 bg-[#13222e]/80 backdrop-blur-xl text-white/80"
                  : "border-[#dcd9cd] bg-white/95 backdrop-blur-xl text-[#12202b]"
              }`}
            >
              <MagnifyingGlassIcon className="h-3.5 w-3.5 opacity-50 shrink-0" />
              <input
                type="text"
                placeholder="Search files, clauses, drafts..."
                className="w-full bg-transparent focus:outline-none placeholder:opacity-50"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isDark
                  ? "border-white/15 hover:bg-white/10"
                  : "border-[#d8d5c9] bg-white/95 backdrop-blur-xl hover:bg-[#eceae0]"
              }`}
            >
              <ArrowUpTrayIcon className="h-3.5 w-3.5" />
              <span>Upload More</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isDark
                  ? "border-white/15 hover:bg-white/10"
                  : "border-[#d8d5c9] bg-white/95 backdrop-blur-xl hover:bg-[#eceae0]"
              }`}
            >
              <PrinterIcon className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadAll}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${greenBtn}`}
            >
              <ArrowDownTrayIcon className="h-3.5 w-3.5" />
              <span>Download All</span>
            </button>
          </div>
        </header>

        {/* Sub-header with Green Back Button & File Status */}
        <div
          className={`px-4 sm:px-6 py-3 border-b flex items-center justify-between gap-3 ${
            isDark ? "border-white/15" : "border-white/70"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            {onBackToHome && (
              <button
                type="button"
                onClick={onBackToHome}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${greenBtn}`}
              >
                <ArrowLeftIcon className="h-3.5 w-3.5" />
                <span>Exit Workspace</span>
              </button>
            )}
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">{fileName}</p>
              <p className={`text-[11px] flex items-center gap-1.5 ${mutedText}`}>
                {isProcessing ? (
                  <>
                    <SparklesIcon className="h-3 w-3 animate-spin" />
                    <span>{PROCESSING_STEPS[stepIndex]}</span>
                  </>
                ) : (
                  <>
                    <CheckCircleIcon className="h-3.5 w-3.5 text-[#12202b]" />
                    <span>Completed by JAYBEE &middot; Ready for review</span>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* 60:40 Split Workspace */}
        <div className="flex-1 p-3 sm:p-4 flex flex-col lg:flex-row gap-3 lg:h-[calc(100vh-116px)] min-h-0">
        {/* LEFT 60% — Work Area (Drafts, Summary, Advocate Tools) */}
        {expandMode !== "chat" && (
          <div
            className={`flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 ${surface} ${
              expandMode === "work" ? "w-full" : "w-full lg:w-[60%]"
            }`}
          >
            {/* Clean Underline Tabs + Expand Toggle */}
            <div
              className={`flex items-center justify-between gap-2 border-b px-4 ${
                isDark ? "border-white/15" : "border-white/70"
              }`}
            >
              <div className="flex items-center gap-5 overflow-x-auto">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 py-3 text-xs font-medium border-b-2 transition-colors cursor-pointer shrink-0 ${
                        active
                          ? isDark
                            ? "border-[#477894] text-white"
                            : "border-[#12202b] text-[#12202b]"
                          : isDark
                            ? "border-transparent text-white/60 hover:text-white"
                            : "border-transparent text-[#12202b]/60 hover:text-[#12202b]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  setExpandMode((m) => (m === "work" ? "split" : "work"))
                }
                aria-label="Expand or restore Work Area"
                className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                  isDark ? "hover:bg-white/10" : "hover:bg-black/5"
                }`}
              >
                {expandMode === "work" ? (
                  <ArrowsPointingInIcon className="h-4 w-4" />
                ) : (
                  <ArrowsPointingOutIcon className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Work Content Area */}
            <div className="relative flex-1 p-5 overflow-y-auto min-h-[420px]">
              {isProcessing ? (
                <div className="h-full flex flex-col justify-center max-w-lg mx-auto space-y-5">
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-3 w-3 rounded-full animate-ping ${
                        isDark ? "bg-white" : "bg-black"
                      }`}
                    />
                    <p className="text-sm font-semibold">
                      JAYBEE is preparing your advocate workspace...
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {PROCESSING_STEPS.map((label, idx) => {
                      const done = idx < stepIndex;
                      const current = idx === stepIndex;
                      return (
                        <div
                          key={label}
                          className={`rounded-xl border px-4 py-3 text-xs flex items-center justify-between transition-all ${
                            current
                              ? isDark
                                ? "border-white/50 bg-white/10"
                                : "border-black/40 bg-black/5"
                              : done
                                ? isDark
                                  ? "border-white/15 opacity-70"
                                  : "border-black/15 opacity-70"
                                : isDark
                                  ? "border-white/10 opacity-35"
                                  : "border-black/10 opacity-35"
                          }`}
                        >
                          <span>{label}</span>
                          {done && <CheckCircleIcon className="h-4 w-4" />}
                          {current && (
                            <span className="text-[10px] uppercase tracking-widest font-semibold">
                              Working
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <>
                  {activeTab === "mail" && (
                    <div className="h-full flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-semibold uppercase tracking-widest opacity-65">
                          Client / Counsel Mail Draft (Editable)
                        </h3>
                      </div>
                      <textarea
                        value={mailDraft}
                        onChange={(e) => setMailDraft(e.target.value)}
                        className={`flex-1 min-h-[340px] w-full rounded-xl border p-4 text-sm leading-relaxed focus:outline-none resize-none ${
                          isDark
                            ? "border-white/15 bg-black text-white focus:border-white/45"
                            : "border-black/15 bg-white text-black focus:border-black/45"
                        }`}
                      />
                    </div>
                  )}

                  {activeTab === "summary" && (
                    <div className="space-y-4 text-sm">
                      <div className={`rounded-xl border p-4 ${subtleBg} ${isDark ? "border-white/10" : "border-black/10"}`}>
                        <h3 className="text-xs font-semibold uppercase tracking-widest opacity-65 mb-2">
                          Executive Legal Summary
                        </h3>
                        <p className="leading-relaxed">
                          Reviewed <strong>{fileName}</strong>. Core commercial
                          terms, mutual confidentiality, and payment milestones
                          are clearly defined. Two clauses require advocate
                          redline before execution.
                        </p>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <div className={`rounded-xl border p-4 ${isDark ? "border-white/15" : "border-black/10"}`}>
                          <p className="text-xs font-semibold uppercase tracking-widest opacity-60 mb-2">
                            Key Clauses &amp; Citations
                          </p>
                          <ul className="space-y-2 text-xs">
                            <li className="flex items-center justify-between gap-2">
                              <span>&bull; Payment &amp; Invoicing (Net 30)</span>
                              <span className={`rounded px-1.5 py-0.5 text-[10px] font-mono ${subtleBg}`}>Clause 4.1</span>
                            </li>
                            <li className="flex items-center justify-between gap-2">
                              <span>&bull; Mutual Confidentiality (3 Years)</span>
                              <span className={`rounded px-1.5 py-0.5 text-[10px] font-mono ${subtleBg}`}>Clause 6.3</span>
                            </li>
                            <li className="flex items-center justify-between gap-2">
                              <span>&bull; Termination Notice (30 Days)</span>
                              <span className={`rounded px-1.5 py-0.5 text-[10px] font-mono ${subtleBg}`}>Clause 9.2</span>
                            </li>
                          </ul>
                        </div>
                        <div className={`rounded-xl border p-4 ${isDark ? "border-white/15" : "border-black/10"}`}>
                          <p className="text-xs font-semibold uppercase tracking-widest opacity-60 mb-2">
                            Advocate Risk Flags
                          </p>
                          <ul className="space-y-2 text-xs">
                            <li className="flex items-center justify-between gap-2">
                              <span>&bull; Uncapped indirect liability</span>
                              <span className={`rounded px-1.5 py-0.5 text-[10px] font-mono ${subtleBg}`}>Clause 8.2</span>
                            </li>
                            <li className="flex items-center justify-between gap-2">
                              <span>&bull; Auto-renewal without reminder</span>
                              <span className={`rounded px-1.5 py-0.5 text-[10px] font-mono ${subtleBg}`}>Clause 11.1</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "documents" && (
                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold uppercase tracking-widest opacity-65">
                        Generated Advocate Documents
                      </h3>
                      {[
                        {
                          title: `Redline Observations — ${fileName}`,
                          type: "Legal Memo · DOCX / PDF",
                        },
                        {
                          title: "Clause-by-Clause Risk Matrix",
                          type: "Review Sheet · PDF",
                        },
                        {
                          title: "Formal Notice / Amendment Draft",
                          type: "Draft · DOCX",
                        },
                      ].map((doc) => (
                        <div
                          key={doc.title}
                          className={`rounded-xl border p-4 flex items-center justify-between ${
                            isDark ? "border-white/15" : "border-black/10"
                          }`}
                        >
                          <div>
                            <p className="text-sm font-medium">{doc.title}</p>
                            <p className={`text-xs mt-0.5 ${mutedText}`}>
                              {doc.type}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={handleDownloadAll}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                              isDark
                                ? "border-white/20 hover:bg-white hover:text-black"
                                : "border-black/15 hover:bg-black hover:text-white"
                            }`}
                          >
                            Export
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === "tasks" && (
                    <div
                      className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0 md:divide-x ${
                        isDark ? "md:divide-white/15" : "md:divide-black/10"
                      }`}
                    >
                      {/* Left: Tasks Completed */}
                      <div className="space-y-2.5 md:pr-6">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-semibold uppercase tracking-widest opacity-70">
                            Tasks Completed ({completedTasks.length})
                          </h3>
                          <span className="rounded-full bg-[#12202b]/15 text-[#12202b] dark:text-[#7fb8db] px-2.5 py-0.5 text-[10px] font-semibold">
                            Done
                          </span>
                        </div>
                        {completedTasks.length === 0 ? (
                          <p className={`text-xs ${mutedText}`}>
                            No tasks completed yet.
                          </p>
                        ) : (
                          completedTasks.map((task) => (
                            <label
                              key={task.id}
                              className={`flex items-center gap-3 rounded-xl border p-3.5 text-xs cursor-pointer transition-colors ${
                                isDark
                                  ? "border-[#477894]/35 bg-[#477894]/10"
                                  : "border-[#12202b]/25 bg-[#12202b]/[0.05]"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => toggleTask(task.id)}
                                className="h-4 w-4 accent-[#12202b] shrink-0"
                              />
                              <span className="line-through opacity-80">
                                {task.label}
                              </span>
                            </label>
                          ))
                        )}
                      </div>

                      {/* Right: Tasks To Be Completed */}
                      <div className="space-y-2.5 md:pl-6">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-semibold uppercase tracking-widest opacity-70">
                            Tasks To Be Completed ({pendingTasks.length})
                          </h3>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${subtleBg}`}
                          >
                            Pending
                          </span>
                        </div>
                        {pendingTasks.length === 0 ? (
                          <p className={`text-xs ${mutedText}`}>
                            All tasks completed!
                          </p>
                        ) : (
                          pendingTasks.map((task) => (
                            <label
                              key={task.id}
                              className={`flex items-center gap-3 rounded-xl border p-3.5 text-xs cursor-pointer transition-colors ${
                                isDark ? "border-white/15" : "border-black/10"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => toggleTask(task.id)}
                                className="h-4 w-4 accent-[#12202b] shrink-0"
                              />
                              <span>{task.label}</span>
                            </label>
                          ))
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === "court" && (
                    <div className="space-y-4">
                      <div
                        className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 ${
                          isDark
                            ? "border-[#477894]/50 bg-[#477894]/10"
                            : "border-[#12202b]/30 bg-[#12202b]/[0.06]"
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                            <h3 className="text-xs font-semibold uppercase tracking-widest">
                              Live Court Display Board &middot; Synced
                            </h3>
                          </div>
                          <p className={`text-xs mt-1 ${mutedText}`}>
                            Linked with <strong>{fileName}</strong> &middot; Case
                            ID: <span className="font-mono">CASE-2026-842</span>
                          </p>
                        </div>
                        <Link
                          href="/court-intelligence"
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${greenBtn}`}
                        >
                          Open Full Board &rarr;
                        </Link>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3">
                        <div
                          className={`rounded-xl border p-4 ${
                            isDark ? "border-white/15" : "border-black/10"
                          }`}
                        >
                          <p className="text-[11px] font-semibold uppercase tracking-widest opacity-60">
                            Assigned Court Hall
                          </p>
                          <p className="text-sm font-semibold mt-1">
                            High Court &middot; Hall 14
                          </p>
                          <p className={`text-xs mt-0.5 ${mutedText}`}>
                            Hon&apos;ble Justice R. Subramanian
                          </p>
                          <div className="mt-3 pt-2.5 border-t border-current/10 flex items-center justify-between text-xs">
                            <span>Running Item: <strong>#16</strong></span>
                            <span className="font-semibold text-[#477894]">
                              Your Item: #18
                            </span>
                          </div>
                        </div>

                        <div
                          className={`rounded-xl border p-4 ${
                            isDark ? "border-white/15" : "border-black/10"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-[11px] font-semibold uppercase tracking-widest opacity-60">
                              Hearing Alert
                            </p>
                            <BellAlertIcon className="h-4 w-4 text-[#477894]" />
                          </div>
                          <p className="text-sm font-semibold mt-1">
                            ~14 mins away (2 items ahead)
                          </p>
                          <p className={`text-xs mt-0.5 ${mutedText}`}>
                            Next Hearing: 28 Dec 2026 &middot; 10:30 AM
                          </p>
                          <div className="mt-3 pt-2.5 border-t border-current/10 text-[11px] opacity-75">
                            Auto-notify set 3 items before call-over
                          </div>
                        </div>
                      </div>

                      <div
                        className={`rounded-xl border p-4 space-y-2.5 ${
                          isDark ? "border-white/15" : "border-black/10"
                        }`}
                      >
                        <p className="text-xs font-semibold uppercase tracking-widest opacity-65">
                          Nearby Court Display Feeds (Mock)
                        </p>
                        {[
                          {
                            hall: "High Court · Hall 14",
                            item: "Item #16 Running",
                            badge: "2 Ahead (CASE-2026-842)",
                          },
                          {
                            hall: "City Civil Court · Hall 06",
                            item: "Item #09 Running",
                            badge: "Item #14 Queued",
                          },
                          {
                            hall: "Commercial Division · Hall 03",
                            item: "Item #22 Running",
                            badge: "In Session",
                          },
                        ].map((row) => (
                          <div
                            key={row.hall}
                            className={`rounded-lg px-3 py-2 text-xs flex flex-wrap items-center justify-between gap-2 ${subtleBg}`}
                          >
                            <span className="font-medium">{row.hall}</span>
                            <div className="flex items-center gap-3">
                              <span className="font-mono opacity-75">
                                {row.item}
                              </span>
                              <span className="rounded-full bg-[#12202b]/15 text-[#12202b] dark:text-[#7fb8db] px-2 py-0.5 text-[10px] font-semibold">
                                {row.badge}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {/* RIGHT 40% — JAYBEE Chat Interface */}
        {expandMode !== "work" && (
          <div
            className={`flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 ${surface} ${
              expandMode === "chat" ? "w-full" : "w-full lg:w-[40%]"
            }`}
          >
            {/* Chat Header */}
            <div
              className={`flex items-center justify-between border-b px-4 py-2.5 ${
                isDark ? "border-white/15" : "border-black/10"
              }`}
            >
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase">
                  JAYBEE
                </p>
                <p className={`text-[11px] ${mutedText}`}>
                  {isProcessing
                    ? "I'm working on your document. Kindly wait."
                    : "You can request changes anytime."}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setExpandMode((m) => (m === "chat" ? "split" : "chat"))
                }
                aria-label="Expand or restore Chat"
                className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                  isDark ? "hover:bg-white/10" : "hover:bg-black/5"
                }`}
              >
                {expandMode === "chat" ? (
                  <ArrowsPointingInIcon className="h-4 w-4" />
                ) : (
                  <ArrowsPointingOutIcon className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5 min-h-0">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`w-fit rounded-xl px-4 py-3 text-xs leading-relaxed border ${
                    msg.sender === "jaybee"
                      ? isDark
                        ? "bg-white/[0.04] border-white/10 text-white/90 max-w-[90%]"
                        : "bg-black/[0.03] border-black/10 text-black/90 max-w-[90%]"
                      : isDark
                        ? "bg-white text-black border-white ml-auto max-w-[85%]"
                        : "bg-black text-white border-black ml-auto max-w-[85%]"
                  }`}
                >
                  {msg.sender === "jaybee" && (
                    <p className={`text-[10px] font-semibold uppercase tracking-widest mb-1 ${mutedText}`}>
                      JAYBEE
                    </p>
                  )}
                  <span>{msg.text}</span>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Chips + Chat Input */}
            <div
              className={`border-t px-3 pt-2.5 pb-1.5 flex flex-wrap gap-1.5 ${
                isDark ? "border-white/15" : "border-black/10"
              }`}
            >
              {[
                "Make tone formal",
                "Tighten indemnity cap",
                "Add jurisdiction note",
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleSendChat(chip)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    isDark
                      ? "border-white/15 text-white/75 hover:bg-white hover:text-black"
                      : "border-black/15 text-black/75 hover:bg-black hover:text-white"
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChat();
              }}
              className="px-3 pb-3 pt-1.5 flex items-center gap-2"
            >
              <MicWaveformButton
                isListening={isListening}
                supported={micSupported}
                onClick={toggleListening}
                size="md"
              />

              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={
                  isListening
                    ? "Listening... speak your request"
                    : "Ask JAYBEE for changes..."
                }
                className={`flex-1 min-w-0 rounded-xl border px-3.5 py-2 text-xs focus:outline-none ${
                  isDark
                    ? "border-white/15 bg-black text-white placeholder:text-white/45 focus:border-white/50"
                    : "border-black/15 bg-white text-black placeholder:text-black/45 focus:border-black/50"
                }`}
              />
              <button
                type="submit"
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${greenBtn}`}
              >
                Ask JAYBEE
              </button>
            </form>
          </div>
        )}
        </div>
      </div>

      {/* Centered Pop-up Pricing Notification (5s after work completion) */}
      <AnimatePresence>
        {pricingPopup !== "hidden" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm ${
              isDark ? "bg-black/65" : "bg-black/25"
            }`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-label="AdvocatePro Pricing Notification"
              className={`relative w-full max-w-md rounded-3xl border p-7 shadow-2xl ${
                isDark
                  ? "bg-black border-white/25 text-white"
                  : "bg-white border-black/20 text-black"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl p-1.5 shadow-sm ${
                    isDark ? "bg-white" : "bg-white border border-black/10"
                  }`}
                >
                  <img
                    src="/images/logo.png"
                    alt="AdvocatePro"
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] opacity-85">
                  Advocate<span className={isDark ? "text-[#60a5fa]" : "text-[#2563eb]"}>Pro</span>
                </span>
              </div>

              {pricingPopup === "ask" ? (
                <>
                  <p className="text-base sm:text-lg font-semibold leading-snug pr-4">
                    Do you want to see our pricing details?
                  </p>
                  <p className={`mt-2 text-xs leading-relaxed ${mutedText}`}>
                    Explore Starter, Pro, and Enterprise plans tailored for your legal practice.
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPricingPopup("hidden");
                        router.push("/pricing");
                      }}
                      className={`rounded-xl px-6 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                        isDark
                          ? "bg-white text-black hover:bg-white/90"
                          : "bg-black text-white hover:bg-black/90"
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setPricingPopup("declined")}
                      className={`rounded-xl border px-6 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                        isDark
                          ? "border-white/25 hover:bg-white/10"
                          : "border-black/20 hover:bg-black/5"
                      }`}
                    >
                      No
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-base sm:text-lg font-semibold leading-snug pr-4">
                    Upgrade or purchase a plan to feel more of JAYBEE&apos;s magic!
                  </p>
                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setPricingPopup("hidden")}
                      className={`rounded-xl border px-5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        isDark
                          ? "border-white/25 hover:bg-white/10"
                          : "border-black/20 hover:bg-black/5"
                      }`}
                    >
                      Got it
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
