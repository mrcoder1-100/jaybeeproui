"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeftIcon,
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon,
  PaperClipIcon,
  SparklesIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { PageSideImages } from "@/components/shared/PageSideImages";

interface WaMessage {
  id: string;
  sender: "user" | "jaybee";
  text: string;
  time: string;
  fileName?: string;
}

const INITIAL_WA_MESSAGES: WaMessage[] = [
  {
    id: "w1",
    sender: "user",
    text: "CASE-2026-842 — Send full client & hearing details",
    time: "10:14 AM",
  },
  {
    id: "w2",
    sender: "jaybee",
    text: "Case Code: CASE-2026-842\nClient: Meridian Logistics Pvt. Ltd. (Rep: Mr. Arvind Rao)\nMatter: Commercial Lease Termination & Indemnity\nCourt: High Court · Hall 14 · Item #18\nNext Hearing: 28 Dec 2026, 10:30 AM\nStatus: Redline Mail & Executive Summary ready in your Workspace.",
    time: "10:14 AM",
  },
];

function JaybeeWaAvatar() {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-transparent border border-white/20 shrink-0">
      <svg viewBox="0 0 160 160" className="h-7 w-7" fill="none">
        <circle cx="80" cy="28" r="9" fill="#12202b" />
        <line
          x1="44"
          y1="48"
          x2="116"
          y2="48"
          stroke="#12202b"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <line
          x1="80"
          y1="48"
          x2="80"
          y2="132"
          stroke="#12202b"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <line
          x1="62"
          y1="132"
          x2="98"
          y2="132"
          stroke="#12202b"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 62 62 H 46 V 114 H 62"
          stroke="#12202b"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 98 62 H 114 V 114 H 98"
          stroke="#12202b"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function WhatsappPage() {
  const [isDark, setIsDark] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState<WaMessage[]>([]);
  const [input, setInput] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, showChat]);

  // When Try It opens the empty WhatsApp chat, JAYBEE greets after a brief load
  useEffect(() => {
    if (!showChat) return;
    setMessages([]);
    const timer = setTimeout(() => {
      setMessages([
        {
          id: `jb-greet-${Date.now()}`,
          sender: "jaybee",
          text: "Hi, I'm JAYBEE. How are you? How's your day today? What do you need?",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }, 650);
    return () => clearTimeout(timer);
  }, [showChat]);

  const nowTime = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const sendText = (override?: string) => {
    const text = (override ?? input).trim();
    if (!text) return;

    const time = nowTime();
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text, time },
    ]);
    if (!override) setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `j-${Date.now()}`,
          sender: "jaybee",
          text: "Upgrade to use this feature.",
          time: nowTime(),
        },
      ]);
    }, 500);
  };

  const handleFileUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    const time = nowTime();
    setMessages((prev) => [
      ...prev,
      {
        id: `uf-${Date.now()}`,
        sender: "user",
        text: `Sent document: ${file.name}`,
        fileName: file.name,
        time,
      },
    ]);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `jf-${Date.now()}`,
          sender: "jaybee",
          text: "Upgrade to use this feature.",
          time: nowTime(),
        },
      ]);
    }, 500);
  };

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden px-4 sm:px-6 py-6 sm:py-8 transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <PageSideImages
        isDark={isDark}
        leftSrc="/images/capabilities/whatsapp-anywhere.jpg"
        leftAlt="Operate Through WhatsApp"
        rightSrc="/images/blog/civil-cpc.jpg"
        rightAlt="Legal Notices & Case Briefs"
      />
      <div className="relative z-10 mx-auto max-w-6xl mb-12">
        <AppNavbar
          isDark={isDark}
          onToggleTheme={() => {
            const next = !isDark;
            setIsDark(next);
            applyTheme(next);
          }}
        />
      </div>
      <div className="relative z-10 mx-auto max-w-5xl">

        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] mb-6 ${
              isDark
                ? "border-[#477894]/50 bg-[#477894]/15 text-[#7fb8db]"
                : "border-[#12202b]/30 bg-[#12202b]/10 text-[#12202b]"
            }`}
          >
            <SparklesIcon className="h-3.5 w-3.5" />
            Anywhere Access &middot; AdvocatePro
          </span>

          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.08]">
            You Can Use JAYBEE Using WhatsApp
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed opacity-80">
            Send a case code, upload legal documents, or pull up full client and
            hearing details directly inside a normal WhatsApp chat—synced
            instantly with your AdvocatePro Workspace.
          </p>

          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={() => setShowChat(true)}
              className={`inline-flex items-center gap-2.5 rounded-2xl px-9 py-3.5 text-sm font-semibold text-white transition-all hover:scale-[1.02] cursor-pointer shadow-sm ${
                isDark
                  ? "bg-[#477894] hover:bg-[#38627a]"
                  : "bg-[#12202b] hover:bg-[#38627a]"
              }`}
            >
              <ChatBubbleLeftRightIcon className="h-4 w-4" />
              <span>Try It</span>
            </button>
          </div>
        </div>

        {/* Mock WhatsApp Chat Interface */}
        <AnimatePresence>
          {showChat && (
            <motion.section
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-12 mx-auto max-w-md rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            >
              {/* WhatsApp Header */}
              <div className="bg-[#12202b] text-white px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <JaybeeWaAvatar />
                  <div>
                    <p className="text-sm font-semibold leading-tight">
                      JAYBEE &middot; AdvocatePro
                    </p>
                    <p className="text-[11px] text-white/80">
                      online &middot; Verified Legal AI
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-medium">
                  WhatsApp Mock
                </span>
              </div>

              {/* WhatsApp Chat Body */}
              <div
                className={`h-96 overflow-y-auto p-4 space-y-3 ${
                  isDark ? "bg-[#0b141a]" : "bg-[#efeae2]"
                }`}
              >
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm whitespace-pre-line ${
                      m.sender === "user"
                        ? isDark
                          ? "ml-auto bg-[#005c4b] text-white rounded-tr-sm"
                          : "ml-auto bg-[#d9fdd3] text-[#111b21] rounded-tr-sm"
                        : isDark
                          ? "bg-[#202c33] text-white rounded-tl-sm"
                          : "bg-white text-[#111b21] rounded-tl-sm"
                    }`}
                  >
                    <p>{m.text}</p>
                    <div className="mt-1 flex items-center justify-end gap-1 text-[10px] opacity-60">
                      <span>{m.time}</span>
                      {m.sender === "user" && (
                        <span className="inline-flex -space-x-1 text-[#53bdeb]">
                          <CheckIcon className="h-3 w-3" />
                          <CheckIcon className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                  </div>
                ))}
                <div ref={endRef} />
              </div>

              {/* WhatsApp Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendText();
                }}
                className={`px-3 py-2.5 flex items-center gap-2 border-t ${
                  isDark
                    ? "bg-[#202c33] border-white/10"
                    : "bg-[#f0f2f5] border-black/10"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={(e) => handleFileUpload(e.target.files)}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Attach document"
                  className="p-2 rounded-full opacity-70 hover:opacity-100 cursor-pointer"
                >
                  <PaperClipIcon className="h-4 w-4" />
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className={`flex-1 min-w-0 rounded-full px-4 py-2 text-xs focus:outline-none ${
                    isDark
                      ? "bg-[#2a3942] text-white placeholder:text-white/45"
                      : "bg-white text-[#111b21] placeholder:text-black/45"
                  }`}
                />
                <button
                  type="submit"
                  aria-label="Send WhatsApp message"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#12202b] text-white hover:bg-[#38627a] transition-colors cursor-pointer shrink-0"
                >
                  <PaperAirplaneIcon className="h-4 w-4" />
                </button>
              </form>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
