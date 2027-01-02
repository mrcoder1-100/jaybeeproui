"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  CheckIcon,
  ShieldCheckIcon,
  BuildingLibraryIcon,
} from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { PageSideImages } from "@/components/shared/PageSideImages";
import { INDIA_STATES_DISTRICTS } from "@/data/indiaLocations";

const CASE_INTEL_FEATURES = [
  "Live court hall item number tracking",
  "Early alerts before your matter is called",
  "Case summaries & hearing timeline sync",
  "Linked directly inside your AI Workspace",
];

const STAGES = [
  { num: 1, label: "WhatsApp Verify" },
  { num: 2, label: "Details" },
  { num: 3, label: "Confirm & Pay" },
] as const;

export default function CaseIntelligenceSignupPage() {
  const [isDark, setIsDark] = useState(false);
  const [stage, setStage] = useState<1 | 2 | 3>(1);

  // Stage 1: WhatsApp + 4-digit OTP
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Stage 2: Name, Location (State + District), Email
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");

  // Stage 3 -> Success
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    if (digit && index < 3) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const canSendOtp = whatsappNumber.trim().length >= 10;
  const otpComplete = otpSent && otp.every((d) => d.length === 1);

  const stage2Valid =
    fullName.trim().length > 0 &&
    email.trim().includes("@") &&
    selectedState.trim().length > 0 &&
    selectedDistrict.trim().length > 0;

  const confirmAndPay = () => {
    if (isPaying) return;
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      setPaymentSuccess(true);
    }, 900);
  };

  const cardSurface = isDark
    ? "bg-[#13222e]/85 border-white/15 text-[#edf3f7]"
    : "bg-white/90 border-white/80 text-[#12202b] shadow-[0_18px_48px_rgba(44,82,108,0.14)]";

  const inputClass = `w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none transition-colors ${
    isDark
      ? "border-white/15 bg-white/5 text-white placeholder:text-white/40 focus:border-[#60a5fa]"
      : "border-black/15 bg-white text-[#12202b] placeholder:text-black/40 focus:border-[#2563eb]"
  }`;

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden px-4 sm:px-6 py-6 sm:py-8 flex flex-col transition-colors duration-300 ${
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

      <div className="relative z-40 mx-auto w-full max-w-6xl mb-8">
        <AppNavbar
          isDark={isDark}
          onToggleTheme={() => {
            const next = !isDark;
            setIsDark(next);
            applyTheme(next);
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-2xl flex-1 flex flex-col justify-center pb-12">
        {paymentSuccess ? (
          /* PAYMENT SUCCESS PAGE */
          <section
            className={`rounded-3xl border p-8 sm:p-12 backdrop-blur-2xl text-center space-y-6 ${cardSurface}`}
          >
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                isDark
                  ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
                  : "border-emerald-600/25 bg-emerald-500/10 text-emerald-800"
              }`}
            >
              <BuildingLibraryIcon className="h-3.5 w-3.5" />
              Congrats! Your Case Intelligence Desk Is In Queue
            </span>

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
              <CheckCircleIcon className="h-9 w-9" />
            </div>

            <div className="space-y-2">
              <h1 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight">
                Payment Successful
              </h1>
              <p className="text-sm sm:text-base opacity-80 max-w-md mx-auto leading-relaxed">
                A verification link has been sent to your registered WhatsApp
                number{" "}
                <strong className="font-semibold">{whatsappNumber}</strong>.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/court-intelligence"
                className="inline-flex items-center gap-2 rounded-2xl border border-current/15 px-6 py-2.5 text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <ArrowLeftIcon className="h-3.5 w-3.5" />
                <span>Back to Case Intelligence</span>
              </Link>
              <Link
                href="/workspace"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#477894] hover:bg-[#38627a] text-white px-6 py-2.5 text-xs font-semibold transition-colors"
              >
                <span>Go to Workspace</span>
              </Link>
            </div>
          </section>
        ) : (
          <section
            className={`rounded-3xl border p-6 sm:p-8 backdrop-blur-2xl space-y-6 ${cardSurface}`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-current/10 pb-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-60">
                  AdvocatePro Live Court Sync
                </p>
                <h1 className="font-editorial text-2xl sm:text-3xl font-normal tracking-tight mt-0.5">
                  Join Case Intelligence
                </h1>
              </div>
              <Link
                href="/court-intelligence"
                className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-70 hover:opacity-100"
              >
                <ArrowLeftIcon className="h-3.5 w-3.5" />
                <span>Back</span>
              </Link>
            </div>

            {/* 1 — 2 — 3 Stages Stepper */}
            <div className="flex items-center justify-between px-2 sm:px-6">
              {STAGES.map((item, idx) => {
                const isDone = stage > item.num;
                const isActive = stage === item.num;
                return (
                  <div
                    key={item.num}
                    className={`flex items-center ${
                      idx < STAGES.length - 1 ? "flex-1" : ""
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1.5">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                          isDone
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : isActive
                              ? "border-[#477894] bg-[#477894] text-white shadow-sm"
                              : isDark
                                ? "border-white/20 bg-white/5 text-white/50"
                                : "border-black/15 bg-black/5 text-black/45"
                        }`}
                      >
                        {isDone ? <CheckIcon className="h-4 w-4" /> : item.num}
                      </div>
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap ${
                          isActive || isDone ? "opacity-90" : "opacity-45"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>

                    {idx < STAGES.length - 1 && (
                      <div
                        className={`mx-2 sm:mx-4 h-0.5 flex-1 -mt-5 transition-colors ${
                          stage > item.num
                            ? "bg-emerald-500"
                            : isDark
                              ? "bg-white/15"
                              : "bg-black/10"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* STAGE 1: WhatsApp Number + Verify + 4-Digit OTP + Proceed */}
            {stage === 1 && (
              <div className="space-y-5 pt-1">
                <div
                  className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
                    isDark
                      ? "bg-white/[0.04] border-white/15"
                      : "bg-[#477894]/[0.06] border-[#477894]/20"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-base font-bold tracking-tight">
                      Case Intelligence{" "}
                      <span className="text-xs font-medium opacity-75">
                        (With Display Board)
                      </span>
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`text-xl font-bold ${
                          isDark ? "text-[#7fb8db]" : "text-[#477894]"
                        }`}
                      >
                        &#8377;999
                      </span>
                      <span className="text-[11px] opacity-70">
                        + GST / month
                      </span>
                    </div>
                  </div>

                  <div
                    className={`rounded-xl border px-3.5 py-2 flex items-center gap-2 text-xs font-semibold ${
                      isDark
                        ? "border-amber-400/35 bg-amber-500/10 text-amber-200"
                        : "border-amber-600/30 bg-amber-500/10 text-amber-900"
                    }`}
                  >
                    <ShieldCheckIcon className="h-4 w-4 shrink-0" />
                    <span>PAN &amp; Aadhaar Verification is Mandatory</span>
                  </div>
                </div>

                {/* WhatsApp Input + Verify */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider opacity-70">
                    WhatsApp Number
                  </label>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="tel"
                      value={whatsappNumber}
                      onChange={(e) => {
                        setWhatsappNumber(e.target.value);
                        setOtpSent(false);
                        setOtp(["", "", "", ""]);
                      }}
                      placeholder="+91 98765 43210"
                      className={`${inputClass} flex-1`}
                    />
                    <button
                      type="button"
                      disabled={!canSendOtp}
                      onClick={() => {
                        setOtpSent(true);
                        setTimeout(() => otpRefs.current[0]?.focus(), 50);
                      }}
                      className={`shrink-0 rounded-xl px-5 py-2.5 text-xs font-semibold transition-colors ${
                        canSendOtp
                          ? "bg-[#12202b] hover:bg-[#38627a] text-white cursor-pointer"
                          : "bg-black/15 dark:bg-white/15 opacity-50 cursor-not-allowed"
                      }`}
                    >
                      {otpSent ? "Verified Sent" : "Verify"}
                    </button>
                  </div>
                </div>

                {/* 4-Digit OTP Boxes */}
                {otpSent && (
                  <div className="space-y-2">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider opacity-70 text-center">
                      Enter 4-Digit WhatsApp Verification Code
                    </label>
                    <div className="flex items-center justify-center gap-3">
                      {otp.map((digit, idx) => (
                        <input
                          key={idx}
                          ref={(el) => {
                            otpRefs.current[idx] = el;
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(idx, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                          className={`h-12 w-12 rounded-xl border text-center text-lg font-bold focus:outline-none transition-colors ${
                            isDark
                              ? "border-white/20 bg-white/5 text-white focus:border-[#60a5fa]"
                              : "border-black/20 bg-white text-[#12202b] focus:border-[#2563eb]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  disabled={!otpComplete}
                  onClick={() => setStage(2)}
                  className={`w-full rounded-2xl py-3.5 text-sm font-semibold transition-all ${
                    otpComplete
                      ? "bg-[#477894] hover:bg-[#38627a] text-white cursor-pointer shadow-sm"
                      : isDark
                        ? "bg-white/15 text-white/45 cursor-not-allowed"
                        : "bg-black/15 text-black/40 cursor-not-allowed"
                  }`}
                >
                  Proceed
                </button>
              </div>
            )}

            {/* STAGE 2: Name, Location (State & District), Email + Proceed */}
            {stage === 2 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (stage2Valid) setStage(3);
                }}
                className="space-y-4 pt-1"
              >
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider opacity-70">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Adv. Priya Sharma"
                    className={inputClass}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider opacity-70">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="advocate@chambers.in"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider opacity-70">
                      State
                    </label>
                    <select
                      required
                      value={selectedState}
                      onChange={(e) => {
                        setSelectedState(e.target.value);
                        setSelectedDistrict("");
                      }}
                      className={inputClass}
                    >
                      <option value="">Select State</option>
                      {Object.keys(INDIA_STATES_DISTRICTS).map((stateName) => (
                        <option
                          key={stateName}
                          value={stateName}
                          className="text-black"
                        >
                          {stateName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider opacity-70">
                      District
                    </label>
                    <select
                      required
                      disabled={!selectedState}
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                      className={`${inputClass} disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      <option value="">
                        {selectedState
                          ? "Select District"
                          : "Choose State first"}
                      </option>
                      {(INDIA_STATES_DISTRICTS[selectedState] ?? []).map(
                        (dist) => (
                          <option key={dist} value={dist} className="text-black">
                            {dist}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStage(1)}
                    className="sm:w-1/3 rounded-2xl border border-current/20 py-3.5 text-xs sm:text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={!stage2Valid}
                    className={`flex-1 rounded-2xl py-3.5 text-sm font-semibold transition-all ${
                      stage2Valid
                        ? "bg-[#477894] hover:bg-[#38627a] text-white cursor-pointer shadow-sm"
                        : isDark
                          ? "bg-white/15 text-white/45 cursor-not-allowed"
                          : "bg-black/15 text-black/40 cursor-not-allowed"
                    }`}
                  >
                    Proceed
                  </button>
                </div>
              </form>
            )}

            {/* STAGE 3: Final Re-Confirmation + Pay */}
            {stage === 3 && (
              <div className="space-y-5 pt-1">
                <div
                  className={`rounded-2xl border p-5 space-y-4 ${
                    isDark
                      ? "bg-white/[0.04] border-white/15"
                      : "bg-[#477894]/[0.06] border-[#477894]/20"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-current/10">
                    <span className="text-base sm:text-lg font-bold tracking-tight">
                      This is Case Intelligence{" "}
                      <span className="text-xs sm:text-sm font-medium opacity-75">
                        (With Display Board)
                      </span>
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`text-2xl font-bold ${
                          isDark ? "text-[#7fb8db]" : "text-[#477894]"
                        }`}
                      >
                        &#8377;999
                      </span>
                      <span className="text-xs opacity-70">+ GST / month</span>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm">
                    {CASE_INTEL_FEATURES.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckIcon
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            isDark ? "text-[#7fb8db]" : "text-[#477894]"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-xs opacity-80 space-y-1">
                  <p>
                    <strong>Applicant:</strong> {fullName}
                  </p>
                  <p>
                    <strong>WhatsApp:</strong> {whatsappNumber} &middot;{" "}
                    <strong>Email:</strong> {email}
                  </p>
                  <p>
                    <strong>Location:</strong> {selectedDistrict},{" "}
                    {selectedState}
                  </p>
                </div>

                <p className="text-sm sm:text-base font-semibold text-center pt-1">
                  Are you sure you want to proceed?
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    disabled={isPaying}
                    onClick={() => setStage(2)}
                    className="sm:w-1/3 rounded-2xl border border-current/20 py-3.5 text-xs sm:text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Go Back
                  </button>
                  <button
                    type="button"
                    disabled={isPaying}
                    onClick={confirmAndPay}
                    className="flex-1 rounded-2xl bg-[#477894] hover:bg-[#38627a] text-white py-3.5 text-sm font-semibold transition-colors cursor-pointer shadow-sm"
                  >
                    {isPaying
                      ? "Processing Payment..."
                      : "Yes, Proceed & Pay ₹999"}
                  </button>
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
