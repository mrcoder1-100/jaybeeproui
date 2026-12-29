"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeftIcon,
  EyeIcon,
  EyeSlashIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { RopeThemeToggle } from "@/components/shared/RopeThemeToggle";
import { PageLegalArtworks } from "@/components/shared/LegalArtworkSuite";

export default function RegisterPage() {
  const [isDark, setIsDark] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) return;
    setRegistered(true);
  };

  const cardBg = isDark
    ? "bg-[#13222e]/80 backdrop-blur-xl border-white/15"
    : "bg-white/95 backdrop-blur-xl border-white/70";

  const inputCls = isDark
    ? "border-white/15 bg-transparent text-[#edf3f7] placeholder:text-white/40 focus:border-[#477894]"
    : "border-[#dcd9cd] bg-white text-[#12202b] placeholder:text-black/40 focus:border-[#12202b]";

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden px-4 sm:px-6 py-6 sm:py-8 flex flex-col justify-between transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <PageLegalArtworks
        isDark={isDark}
        leftMotif="scroll"
        rightMotif="fountainPen"
        breakpoint="lg"
      />
      {/* Top Bar */}
      <div className="mx-auto w-full max-w-5xl flex items-center justify-between">
        <Link
          href="/#home-section"
          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-medium transition-colors ${
            isDark
              ? "border-white/15 hover:bg-[#477894] hover:border-[#477894] hover:text-white"
              : "border-[#d8d5c9] bg-white/95 backdrop-blur-xl hover:bg-[#12202b] hover:border-[#12202b] hover:text-white"
          }`}
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <RopeThemeToggle
          isDark={isDark}
          inline
          onToggle={() => {
            const next = !isDark;
            setIsDark(next);
            applyTheme(next);
          }}
        />
      </div>

      {/* Centered Registration Card */}
      <div className="mx-auto my-auto w-full max-w-md py-10">
        <div className={`rounded-3xl border p-7 sm:p-8 shadow-sm ${cardBg}`}>
          <div className="flex items-center gap-3 mb-6">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl p-1 shadow-sm ${
                isDark ? "bg-white/95" : "bg-white border border-[#12202b]/10"
              }`}
            >
              <img
                src="/images/logo.png"
                alt="AdvocatePro"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-80">
                Advocate<span className={isDark ? "text-[#60a5fa]" : "text-[#2563eb]"}>Pro</span>
              </p>
              <p className="text-[11px] opacity-50">Powered by JAYBEE</p>
            </div>
          </div>

          {registered ? (
            <div className="space-y-5">
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                  isDark
                    ? "bg-[#477894]/20 text-[#7fb8db]"
                    : "bg-[#12202b]/10 text-[#12202b]"
                }`}
              >
                <CheckCircleIcon className="h-6 w-6" />
              </div>
              <div>
                <h1 className="font-editorial text-2xl font-normal mb-2">
                  Verify your email
                </h1>
                <p className="text-xs leading-relaxed opacity-70">
                  Welcome, <strong>{fullName}</strong>! We&apos;ve sent a demo
                  verification link to <strong>{email}</strong>.
                </p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <Link
                  href="/#home-section"
                  className={`flex-1 text-center rounded-xl py-2.5 text-xs font-semibold text-white transition-colors ${
                    isDark
                      ? "bg-[#477894] hover:bg-[#38627a]"
                      : "bg-[#12202b] hover:bg-[#38627a]"
                  }`}
                >
                  Continue to AdvocatePro
                </Link>
                <Link
                  href="/login"
                  className={`rounded-xl border px-4 py-2.5 text-xs font-medium transition-colors ${
                    isDark
                      ? "border-white/15 hover:bg-white/10"
                      : "border-[#d8d5c9] hover:bg-black/5"
                  }`}
                >
                  Sign In
                </Link>
              </div>
            </div>
          ) : (
            <>
              <h1 className="font-editorial text-3xl font-normal mb-1.5">
                Create your account
              </h1>
              <p className="text-xs opacity-65 mb-6">
                Join AdvocatePro and let JAYBEE handle your legal paperwork.
              </p>

              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5 opacity-80">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Adv. Sam"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:outline-none ${inputCls}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5 opacity-80">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="advocate@chambers.com"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:outline-none ${inputCls}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5 opacity-80">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className={`w-full rounded-xl border px-3.5 py-2.5 pr-10 text-xs focus:outline-none ${inputCls}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 opacity-55 hover:opacity-100 cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeSlashIcon className="h-4 w-4" />
                      ) : (
                        <EyeIcon className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className={`w-full rounded-xl py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer ${
                    isDark
                      ? "bg-[#477894] hover:bg-[#38627a]"
                      : "bg-[#12202b] hover:bg-[#38627a]"
                  }`}
                >
                  Create Account
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-current/10 flex items-center justify-between text-xs">
                <span className="opacity-65">Already have an account?</span>
                <Link
                  href="/login"
                  className="font-semibold text-[#12202b] dark:text-[#7fb8db] hover:underline"
                >
                  Sign In
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      <footer className="mx-auto w-full max-w-5xl text-center text-[11px] opacity-50">
        AdvocatePro &mdash; Demo Registration (Supabase Auth ready)
      </footer>
    </main>
  );
}
