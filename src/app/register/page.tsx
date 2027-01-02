"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  PhoneIcon,
  CpuChipIcon,
  BuildingLibraryIcon,
  BriefcaseIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { RopeThemeToggle } from "@/components/shared/RopeThemeToggle";

const PLATFORM_PILLARS = [
  {
    icon: PhoneIcon,
    color: "text-[#2563eb] bg-[#2563eb]/10",
    title: "CAAS Voice Agents",
    desc: "AI voice desk that answers client calls while you argue in court, capturing matter context.",
  },
  {
    icon: CpuChipIcon,
    color: "text-[#477894] bg-[#477894]/12",
    title: "Proactive Intelligence",
    desc: "Upload your brief once — JAYBEE prepares summaries, risk flags, and drafts automatically.",
  },
  {
    icon: BuildingLibraryIcon,
    color: "text-[#0ea5e9] bg-[#0ea5e9]/10",
    title: "Live Court Display Boards",
    desc: "Real-time High Court & District Court item tracking synced straight to your workspace.",
  },
  {
    icon: BriefcaseIcon,
    color: "text-[#12202b] bg-[#12202b]/10",
    title: "60:40 AI Workspace",
    desc: "Upload case files, ask a question, and let JAYBEE draft pleadings and client mail.",
  },
];

const TRUSTED_FORUMS = [
  "Supreme Court",
  "High Courts",
  "District Courts",
  "Chambers",
  "Law Firms",
  "In-House",
];

const TERMS_SECTIONS = [
  {
    title: "1. Professional Assistance, Not Legal Advice",
    body: "AdvocatePro provides AI-assisted drafting, research, call answering (CAAS), and live court tracking tools designed for qualified legal professionals. All outputs must be reviewed and verified by an advocate before filing or client delivery.",
  },
  {
    title: "2. Account & Chamber Responsibilities",
    body: "You are responsible for maintaining the confidentiality of your account credentials and for all activity conducted under your chamber workspace.",
  },
  {
    title: "3. Data Confidentiality & Matter Isolation",
    body: "Your law firm or chamber remains the Data Fiduciary for all case files, client briefs, pleadings, and correspondence uploaded to AdvocatePro. Client matters are isolated and never used to train public or third-party AI models.",
  },
  {
    title: "4. Intellectual Property",
    body: "You retain full ownership of all uploaded documents, briefs, and generated drafts. Legal AI Coding Private Limited retains all rights to the AdvocatePro software, interface, and underlying JAYBEE AI architecture.",
  },
  {
    title: "5. Governing Law & Jurisdiction",
    body: "These Terms are governed by the laws of India, with exclusive jurisdiction vested in the competent courts of Bengaluru, Karnataka.",
  },
];

export default function RegisterPage() {
  const [isDark, setIsDark] = useState(false);
  const [email, setEmail] = useState("");
  const [phoneMode, setPhoneMode] = useState(false);
  const [phone, setPhone] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [hasReadTerms, setHasReadTerms] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [submittedProvider, setSubmittedProvider] = useState<string | null>(
    null
  );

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = phoneMode ? phone.trim() : email.trim();
    if (!target || !acceptedTerms) return;
    setSubmittedProvider(target);
  };

  const handleTermsScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 16) {
      setHasReadTerms(true);
    }
  };

  const canContinue =
    hasReadTerms &&
    acceptedTerms &&
    (phoneMode ? phone.trim().length >= 7 : email.trim().includes("@"));

  return (
    <main
      className={`min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      {/* LEFT HALF: Scenic Indian High Court Backdrop + Frosted Glass Showcase Card */}
      <section className="relative hidden lg:flex items-center justify-center p-10 xl:p-14 overflow-hidden">
        <img
          src="/images/sides/indian-high-court.jpg"
          alt="Indian High Court Architecture"
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />
        {/* Slate-Blue Atmospheric Wash matching site UI */}
        <div
          className={`pointer-events-none absolute inset-0 ${
            isDark
              ? "bg-gradient-to-br from-[#0b141c]/65 via-[#132433]/55 to-[#1c3447]/65"
              : "bg-gradient-to-br from-[#6893ab]/45 via-[#94b5c8]/30 to-[#477894]/45"
          }`}
        />

        {/* Floating Frosted Glass Showcase Card */}
        <div
          className={`relative z-10 w-full max-w-[430px] rounded-3xl border p-7 xl:p-8 backdrop-blur-2xl shadow-[0_24px_70px_rgba(11,20,28,0.28)] ${
            isDark
              ? "bg-[#13222e]/90 border-white/15 text-[#edf3f7]"
              : "bg-white/90 border-white/80 text-[#12202b]"
          }`}
        >
          <h2 className="text-xl font-semibold tracking-tight mb-6">
            India&apos;s full-stack Legal AI OS
          </h2>

          <div className="space-y-5">
            {PLATFORM_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold">
                      {item.title}
                    </p>
                    <p className="text-[11px] leading-relaxed opacity-70 mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-7 pt-5 border-t border-current/10">
            <p className="text-[11px] opacity-60 mb-3">
              Trusted across
            </p>
            <div className="grid grid-cols-3 gap-2">
              {TRUSTED_FORUMS.map((forum) => (
                <span
                  key={forum}
                  className={`rounded-lg px-2 py-1.5 text-center text-[11px] font-semibold ${
                    isDark
                      ? "bg-white/10 text-white/85"
                      : "bg-[#477894]/10 text-[#12202b]/85"
                  }`}
                >
                  {forum}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RIGHT HALF: Frosted Slate-Blue Glassmorphic Sign Up Panel */}
      <section
        className={`relative flex flex-col justify-between px-6 py-6 sm:px-10 backdrop-blur-2xl lg:border-l ${
          isDark
            ? "bg-[#13222e]/65 border-white/15"
            : "bg-white/65 border-white/75"
        }`}
      >
        {/* Top Row: Back to Home + Theme Rope */}
        <div className="flex items-center justify-between">
          <Link
            href="/#home-section"
            className={`inline-flex items-center gap-1.5 text-xs font-medium transition-opacity opacity-70 hover:opacity-100`}
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>Back</span>
          </Link>

          <RopeThemeToggle isDark={isDark} onToggle={handleToggleTheme} />
        </div>

        {/* Centered Auth Container */}
        <div className="mx-auto my-auto w-full max-w-[380px] py-8">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white p-1.5 shadow-sm border border-black/10 mb-3">
              <img
                src="/images/logo.png"
                alt="AdvocatePro"
                className="h-full w-full object-contain"
              />
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Create your account
            </h1>
          </div>

          {submittedProvider ? (
            <div className="space-y-4 text-center py-4">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563eb]/10 text-[#2563eb]">
                <CheckCircleIcon className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium">
                Welcome to{" "}
                <span className="font-brand-serif font-bold text-base">
                  Advocate<span className="text-[#2563eb]">Pro</span>
                </span>
              </p>
              <p className="text-xs opacity-70">
                Signed up with <strong>{submittedProvider}</strong>. Your
                chamber workspace is ready.
              </p>
              <Link
                href="/workspace"
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#12202b] hover:bg-[#38627a] py-2.5 text-sm font-semibold text-white transition-colors"
              >
                Continue to Workspace
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {/* OAuth Pill Buttons */}
              <button
                type="button"
                onClick={() => setSubmittedProvider("Google")}
                className={`w-full flex items-center justify-center gap-3 rounded-full py-3.5 px-5 text-sm font-medium transition-colors cursor-pointer ${
                  isDark
                    ? "bg-white/10 hover:bg-white/15 text-white"
                    : "bg-[#f4f4f5] hover:bg-[#e4e4e7] text-[#12202b]"
                }`}
              >
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.49 14.97 0 12 0 7.31 0 3.25 2.69 1.27 6.61l3.66 2.84C5.8 6.86 8.65 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.52-1.14 2.82-2.4 3.68l3.73 2.9c2.18-2.01 3.69-4.97 3.69-8.82z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M4.93 14.55A7.01 7.01 0 0 1 4.55 12c0-.89.16-1.75.38-2.55L1.27 6.61A11.96 11.96 0 0 0 0 12c0 1.94.46 3.77 1.27 5.39l3.66-2.84z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.73-2.9c-1.07.72-2.45 1.16-4.2 1.16-3.35 0-6.2-2.26-7.21-5.3l-3.66 2.84C3.25 21.31 7.31 24 12 24z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              <button
                type="button"
                onClick={() => setSubmittedProvider("Microsoft")}
                className={`w-full flex items-center justify-center gap-3 rounded-full py-3.5 px-5 text-sm font-medium transition-colors cursor-pointer ${
                  isDark
                    ? "bg-white/10 hover:bg-white/15 text-white"
                    : "bg-[#f4f4f5] hover:bg-[#e4e4e7] text-[#12202b]"
                }`}
              >
                <svg className="h-4 w-4" viewBox="0 0 21 21">
                  <rect x="1" y="1" width="9" height="9" fill="#f25022" />
                  <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
                  <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
                  <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
                </svg>
                <span>Continue with Microsoft</span>
              </button>

              <button
                type="button"
                onClick={() => setSubmittedProvider("Apple")}
                className={`w-full flex items-center justify-center gap-3 rounded-full py-3.5 px-5 text-sm font-medium transition-colors cursor-pointer ${
                  isDark
                    ? "bg-white/10 hover:bg-white/15 text-white"
                    : "bg-[#f4f4f5] hover:bg-[#e4e4e7] text-[#12202b]"
                }`}
              >
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                <span>Continue with Apple</span>
              </button>

              <button
                type="button"
                onClick={() => setPhoneMode((v) => !v)}
                className={`w-full flex items-center justify-center gap-3 rounded-full py-3.5 px-5 text-sm font-medium transition-colors cursor-pointer ${
                  isDark
                    ? "bg-white/10 hover:bg-white/15 text-white"
                    : "bg-[#f4f4f5] hover:bg-[#e4e4e7] text-[#12202b]"
                }`}
              >
                <PhoneIcon className="h-4 w-4" />
                <span>
                  {phoneMode ? "Continue with email" : "Continue with phone"}
                </span>
              </button>

              {/* OR Divider */}
              <div className="relative py-3 flex items-center justify-center">
                <div className="w-full border-t border-current/10" />
                <span
                  className={`px-3 text-[10px] font-medium uppercase tracking-widest opacity-50 ${
                    isDark ? "bg-[#0b141c]" : "bg-white"
                  }`}
                >
                  OR
                </span>
                <div className="w-full border-t border-current/10" />
              </div>

              {/* Email / Phone + Terms + Continue */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {phoneMode ? (
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={`w-full rounded-full border px-5 py-3.5 text-sm focus:outline-none transition-colors ${
                      isDark
                        ? "border-white/15 bg-white/5 text-white placeholder:text-white/40 focus:border-[#60a5fa]"
                        : "border-black/15 bg-white text-[#12202b] placeholder:text-black/40 focus:border-[#2563eb]"
                    }`}
                  />
                ) : (
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g., advocate@chambers.in"
                    className={`w-full rounded-full border px-5 py-3.5 text-sm focus:outline-none transition-colors ${
                      isDark
                        ? "border-white/15 bg-white/5 text-white placeholder:text-white/40 focus:border-[#60a5fa]"
                        : "border-black/15 bg-white text-[#12202b] placeholder:text-black/40 focus:border-[#2563eb]"
                    }`}
                  />
                )}

                <div className="flex flex-col items-center gap-1">
                  <label
                    className={`flex items-center justify-center gap-2 text-xs select-none ${
                      hasReadTerms
                        ? "opacity-85 cursor-pointer"
                        : "opacity-55 cursor-not-allowed"
                    }`}
                  >
                    <input
                      type="checkbox"
                      disabled={!hasReadTerms}
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="h-4 w-4 rounded accent-[#2563eb] disabled:cursor-not-allowed"
                    />
                    <span>
                      I accept the{" "}
                      <button
                        type="button"
                        onClick={() => setShowTermsModal(true)}
                        className="underline font-semibold hover:opacity-100 cursor-pointer text-[#2563eb] dark:text-[#60a5fa]"
                      >
                        terms of service
                      </button>
                    </span>
                  </label>
                  {!hasReadTerms && (
                    <span className="text-[10px] opacity-60">
                      Open and scroll through Terms of Service to enable
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!canContinue}
                  className={`w-full rounded-full py-3.5 text-sm font-semibold transition-all ${
                    canContinue
                      ? "bg-[#12202b] hover:bg-[#2563eb] text-white cursor-pointer"
                      : isDark
                        ? "bg-white/20 text-white/50 cursor-not-allowed"
                        : "bg-[#9ca3af] text-white cursor-not-allowed"
                  }`}
                >
                  Continue
                </button>
              </form>

              <p className="pt-2 text-center text-xs opacity-75">
                Already have an account?{" "}
                <Link href="/login" className="font-semibold hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          )}
        </div>

        <div className="space-y-1.5 text-center">
          <div className="text-[11px] opacity-65">
            <Link
              href="/legal/privacy-policy"
              className="underline hover:opacity-100"
            >
              Privacy Policy
            </Link>
          </div>
          <div className="text-[11px] opacity-45">
            AdvocatePro &mdash; Powered by JAYBEE
          </div>
        </div>
      </section>
      {/* Terms of Service Scroll-to-Unlock Modal */}
      {showTermsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          onClick={() => setShowTermsModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-3xl border p-6 shadow-2xl ${
              isDark
                ? "bg-[#13222e] border-white/15 text-[#edf3f7]"
                : "bg-white border-black/10 text-[#12202b]"
            }`}
          >
            <div className="flex items-center justify-between pb-4 border-b border-current/10">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] opacity-60">
                  AdvocatePro Legal
                </p>
                <h2 className="text-lg font-semibold">Terms of Service</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                aria-label="Close Terms of Service"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <XMarkIcon className="h-4 w-4" />
              </button>
            </div>

            <div
              onScroll={handleTermsScroll}
              className="mt-4 max-h-60 overflow-y-auto pr-2 space-y-4 text-xs leading-relaxed"
            >
              <p className="opacity-75">
                These Terms of Service govern your access to and use of
                AdvocatePro, operated by Legal AI Coding Private Limited. Please
                scroll to the bottom to enable the acceptance checkbox.
              </p>
              {TERMS_SECTIONS.map((sec) => (
                <div key={sec.title} className="space-y-1">
                  <p className="font-semibold">{sec.title}</p>
                  <p className="opacity-75">{sec.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-current/10 flex items-center justify-between gap-3">
              <span className="text-[11px] opacity-70">
                {hasReadTerms
                  ? "All terms read — checkbox unlocked."
                  : "Scroll to the bottom to unlock."}
              </span>
              <button
                type="button"
                disabled={!hasReadTerms}
                onClick={() => {
                  setAcceptedTerms(true);
                  setShowTermsModal(false);
                }}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                  hasReadTerms
                    ? "bg-[#2563eb] hover:bg-[#1d4ed8] text-white cursor-pointer"
                    : "bg-black/15 dark:bg-white/15 opacity-50 cursor-not-allowed"
                }`}
              >
                Accept &amp; Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
