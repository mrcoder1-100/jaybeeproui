"use client";

import { useEffect, useRef, useState } from "react";
import {
  BoltIcon,
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  ClipboardDocumentIcon,
  ClockIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { PageSideImages } from "@/components/shared/PageSideImages";
import { tr, useAppLanguage } from "@/lib/transliteration";

const COUNTRIES = [
  "India",
  "Singapore",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Malaysia",
  "Australia",
  "Other",
];

const ORG_TYPES = [
  "Independent Advocate / Chamber",
  "Litigation Law Firm",
  "Corporate In-House Legal",
  "Senior Counsel Chambers",
  "Legal Research / Academic",
];

function GlassSelect({
  label,
  value,
  options,
  placeholder = "Select...",
  onChange,
  isDark,
}: {
  label: string;
  value: string;
  options: string[];
  placeholder?: string;
  onChange: (val: string) => void;
  isDark: boolean;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-medium mb-1.5 opacity-90">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-base text-left transition-colors cursor-pointer ${
          isDark
            ? "border-white/15 bg-white/5 text-white hover:border-[#60a5fa]"
            : "border-black/15 bg-white text-[#12202b] hover:border-[#477894]"
        }`}
      >
        <span className={value ? "" : "opacity-45"}>
          {value || placeholder}
        </span>
        <ChevronDownIcon
          className={`h-4 w-4 opacity-60 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          className={`absolute left-0 right-0 mt-1.5 z-40 max-h-56 overflow-y-auto rounded-2xl border p-1.5 backdrop-blur-2xl shadow-2xl ${
            isDark
              ? "bg-[#13222e]/95 border-white/15 text-[#edf3f7]"
              : "bg-white/95 border-black/10 text-[#12202b]"
          }`}
        >
          {options.map((opt) => {
            const active = opt === value;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={`w-full text-left rounded-xl px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${
                  active
                    ? isDark
                      ? "bg-[#5c92b3] text-white font-semibold"
                      : "bg-[#477894] text-white font-semibold"
                    : isDark
                      ? "hover:bg-white/10 text-white/85"
                      : "hover:bg-[#477894]/10 text-[#12202b]"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function ContactPage() {
  const [isDark, setIsDark] = useState(false);
  const lang = useAppLanguage();
  const [submitted, setSubmitted] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [phone, setPhone] = useState("");
  const [orgType, setOrgType] = useState("");
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [formError, setFormError] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("hello@advocatepro.in");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleCopyPhone = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("+91 8951990740");
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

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
    if (!country || !orgType) {
      setFormError("Please select both Country and Organization Type.");
      return;
    }
    setFormError("");
    setSubmitted(true);
  };

  const cardSurface = isDark
    ? "bg-[#13222e]/90 border-white/15 text-[#edf3f7]"
    : "bg-white/95 border-white/80 text-[#12202b] shadow-[0_20px_50px_rgba(44,82,108,0.14)]";

  const inputClass = `w-full rounded-xl border px-4 py-3 text-base focus:outline-none transition-colors ${
    isDark
      ? "border-white/15 bg-white/5 text-white placeholder:text-white/40 focus:border-[#60a5fa]"
      : "border-black/15 bg-white text-[#12202b] placeholder:text-black/40 focus:border-[#477894]"
  }`;

  const labelClass = "block text-sm font-medium mb-1.5 opacity-90";

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden px-4 sm:px-6 py-6 sm:py-8 transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <PageSideImages
        isDark={isDark}
        leftSrc="/images/sides/demo-consultation-room.jpg"
        leftAlt="Legal Consultation Room"
        rightSrc="/images/sides/demo-legal-briefing.jpg"
        rightAlt="Senior Advocate Briefing Desk"
      />

      <div className="relative z-30 mx-auto max-w-6xl mb-10">
        <AppNavbar isDark={isDark} onToggleTheme={handleToggleTheme} />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl pb-16">
        <div className="text-center mb-8">
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight">
            {tr("Request Demo", lang)}
          </h1>
          <p className="mt-2.5 text-base sm:text-lg opacity-75">
            {tr(
              "See AdvocatePro working live on real Indian case scenarios.",
              lang
            )}
          </p>
        </div>

        <section
          className={`rounded-3xl border p-6 sm:p-9 backdrop-blur-2xl ${cardSurface}`}
        >
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
                <CheckCircleIcon className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-semibold">Demo Request Received</h2>
              <p className="text-base opacity-75 max-w-md mx-auto">
                Thank you, {firstName}. Our team will reach out to{" "}
                <strong>{email}</strong> shortly to schedule your live
                walkthrough.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFirstName("");
                  setLastName("");
                  setEmail("");
                  setCompany("");
                  setCountry("");
                  setJobTitle("");
                  setPhone("");
                  setOrgType("");
                  setMarketingOptIn(false);
                }}
                className="text-sm font-semibold underline opacity-75 hover:opacity-100 cursor-pointer"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>First Name: *</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First Name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Last Name: *</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last Name"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Business Email Address: *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Business Email Address"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Firm / Company Name: *</label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Firm or Company Name"
                    className={inputClass}
                  />
                </div>
              </div>

              <GlassSelect
                label="Country: *"
                value={country}
                options={COUNTRIES}
                onChange={(val) => {
                  setCountry(val);
                  setFormError("");
                }}
                isDark={isDark}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Job Title / Role: *</label>
                  <input
                    type="text"
                    required
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="Advocate / Partner / Counsel"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Phone Number:</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    className={inputClass}
                  />
                </div>
              </div>

              <GlassSelect
                label="Organization Type: *"
                value={orgType}
                options={ORG_TYPES}
                onChange={(val) => {
                  setOrgType(val);
                  setFormError("");
                }}
                isDark={isDark}
              />

              {formError && (
                <p className="text-xs font-medium text-red-500">{formError}</p>
              )}

              <label className="flex items-start gap-2.5 text-sm opacity-75 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={marketingOptIn}
                  onChange={(e) => setMarketingOptIn(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded accent-[#477894]"
                />
                <span className="leading-relaxed">
                  Yes, I would like to receive updates regarding
                  AdvocatePro&apos;s products, services, and events. I can
                  unsubscribe at any time.
                </span>
              </label>

              <button
                type="submit"
                className={`w-full rounded-xl py-3.5 text-base font-semibold text-white transition-colors cursor-pointer ${
                  isDark
                    ? "bg-[#5c92b3] hover:bg-[#4b7d9c]"
                    : "bg-[#12202b] hover:bg-[#38627a]"
                }`}
              >
                {tr("Submit", lang)}
              </button>
            </form>
          )}
        </section>

        {/* Organized & Innovative Contact Details Bento Card */}
        <section
          className={`mt-6 rounded-3xl border p-6 sm:p-8 backdrop-blur-2xl ${cardSurface}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <p
                className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                  isDark ? "text-[#7fb8db]" : "text-[#477894]"
                }`}
              >
                Direct Contact &amp; Chamber Desk
              </p>
              <h2 className="text-xl font-semibold mt-0.5">
                {tr("Reach Us Directly", lang)}
              </h2>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                isDark
                  ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                  : "border-emerald-600/25 bg-emerald-500/10 text-emerald-800"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              1 Business Day Response
            </span>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div
              className={`rounded-2xl border p-4 transition-colors ${
                isDark
                  ? "border-white/10 bg-white/[0.04]"
                  : "border-black/10 bg-black/[0.02]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                      isDark
                        ? "bg-white/10 text-[#7fb8db]"
                        : "bg-[#477894]/10 text-[#477894]"
                    }`}
                  >
                    <EnvelopeIcon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider opacity-65">
                    Mail
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    isDark
                      ? "border-white/15 bg-white/5 hover:bg-white/10 text-white/80"
                      : "border-black/10 bg-white hover:bg-black/5 text-[#12202b]"
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <ClipboardDocumentIcon className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <a
                href="mailto:hello@advocatepro.in"
                className={`text-base font-semibold hover:underline break-all ${
                  isDark ? "text-[#7fb8db]" : "text-[#2563eb]"
                }`}
              >
                hello@advocatepro.in
              </a>
            </div>

            {/* Contact Number */}
            <div
              className={`rounded-2xl border p-4 transition-colors ${
                isDark
                  ? "border-white/10 bg-white/[0.04]"
                  : "border-black/10 bg-black/[0.02]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                      isDark
                        ? "bg-white/10 text-[#7fb8db]"
                        : "bg-[#477894]/10 text-[#477894]"
                    }`}
                  >
                    <PhoneIcon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider opacity-65">
                    Contact Number
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    isDark
                      ? "border-white/15 bg-white/5 hover:bg-white/10 text-white/80"
                      : "border-black/10 bg-white hover:bg-black/5 text-[#12202b]"
                  }`}
                >
                  {copiedPhone ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <ClipboardDocumentIcon className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <a
                href="tel:+918951990740"
                className={`text-base font-semibold hover:underline ${
                  isDark ? "text-[#7fb8db]" : "text-[#2563eb]"
                }`}
              >
                +91 8951990740
              </a>
            </div>

            {/* HQ */}
            <div
              className={`rounded-2xl border p-4 ${
                isDark
                  ? "border-white/10 bg-white/[0.04]"
                  : "border-black/10 bg-black/[0.02]"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                    isDark
                      ? "bg-white/10 text-[#7fb8db]"
                      : "bg-[#477894]/10 text-[#477894]"
                  }`}
                >
                  <MapPinIcon className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider opacity-65">
                  HQ — Bengaluru
                </span>
              </div>
              <p className="text-sm leading-relaxed opacity-85">
                749, 7th Cross, 14th Main Rd
                <br />
                Mico Layout, BTM Layout 2nd Stage
                <br />
                Bengaluru - 560076, Karnataka, India.
              </p>
            </div>

            {/* Coimbatore Office */}
            <div
              className={`rounded-2xl border p-4 ${
                isDark
                  ? "border-white/10 bg-white/[0.04]"
                  : "border-black/10 bg-black/[0.02]"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                    isDark
                      ? "bg-white/10 text-[#7fb8db]"
                      : "bg-[#477894]/10 text-[#477894]"
                  }`}
                >
                  <MapPinIcon className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider opacity-65">
                  Coimbatore Office
                </span>
              </div>
              <p className="text-sm leading-relaxed opacity-85">
                D Block, 1st floor, SF NO 558/2,
                <br />
                Hanudev infopark Pvt. Ltd,
                <br />
                Udalyampalayam Road, Nava India,
                <br />
                Coimbatore, Tamil Nadu - 641028.
              </p>
            </div>

            {/* Support Hours & Response Time */}
            <div
              className={`sm:col-span-2 rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isDark
                  ? "border-white/10 bg-white/[0.04]"
                  : "border-black/10 bg-black/[0.02]"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                    isDark
                      ? "bg-white/10 text-[#7fb8db]"
                      : "bg-[#477894]/10 text-[#477894]"
                  }`}
                >
                  <ClockIcon className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider opacity-65">
                    Support Hours
                  </span>
                  <p className="text-sm sm:text-base font-medium leading-snug">
                    Monday – Friday · 10:00 AM – 6:00 PM IST
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm opacity-80">
                <BoltIcon className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>
                  We respond to all demo requests within one business day.
                </span>
              </div>
            </div>
          </div>

          {/* What Happens After You Write To Us */}
          <div
            className={`mt-5 rounded-2xl border p-5 ${
              isDark
                ? "border-[#5c92b3]/30 bg-[#477894]/10"
                : "border-[#477894]/25 bg-[#477894]/[0.06]"
            }`}
          >
            <div className="flex items-center gap-2 mb-2.5">
              <SparklesIcon
                className={`h-4 w-4 ${
                  isDark ? "text-[#7fb8db]" : "text-[#477894]"
                }`}
              />
              <p
                className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                  isDark ? "text-[#7fb8db]" : "text-[#477894]"
                }`}
              >
                {tr("What Happens After You Write To Us", lang)}
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed opacity-90">
              We&apos;ll confirm your request within 48 hours and schedule a
              short session where we walk you through the platform live — no
              slides, just the product working on real Indian case scenarios.
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-medium">
              <div
                className={`rounded-xl px-3 py-2 border ${
                  isDark
                    ? "border-white/10 bg-white/5"
                    : "border-black/10 bg-white/75"
                }`}
              >
                <span className="opacity-55 mr-1.5">01</span>
                Confirm within 48 hrs
              </div>
              <div
                className={`rounded-xl px-3 py-2 border ${
                  isDark
                    ? "border-white/10 bg-white/5"
                    : "border-black/10 bg-white/75"
                }`}
              >
                <span className="opacity-55 mr-1.5">02</span>
                Schedule short live session
              </div>
              <div
                className={`rounded-xl px-3 py-2 border ${
                  isDark
                    ? "border-white/10 bg-white/5"
                    : "border-black/10 bg-white/75"
                }`}
              >
                <span className="opacity-55 mr-1.5">03</span>
                Real Indian case walkthrough
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
