"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeftIcon,
  EyeIcon,
  EyeSlashIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { RopeThemeToggle } from "@/components/shared/RopeThemeToggle";
import { PageSideImages } from "@/components/shared/PageSideImages";

export default function LoginPage() {
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    if (forgotMode) {
      setStatusMessage(
        `Password reset link sent to ${email} (Demo). Check your inbox.`
      );
      return;
    }

    setStatusMessage("Signed in successfully (Demo). Redirecting...");
    setTimeout(() => {
      router.push("/#home-section");
    }, 900);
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
      <PageSideImages
        isDark={isDark}
        leftSrc="/images/hero-scales.jpg"
        leftAlt="Scales of Justice"
        rightSrc="/images/sides/legal-library.jpg"
        rightAlt="Law Library"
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

      {/* Centered Auth Card */}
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

          <h1 className="font-editorial text-3xl font-normal mb-1.5">
            {forgotMode ? "Reset your password" : "Welcome back"}
          </h1>
          <p className="text-xs opacity-65 mb-6">
            {forgotMode
              ? "Enter your email to receive a password reset link."
              : "Sign in to access your legal workspace and case files."}
          </p>

          {statusMessage && (
            <div
              className={`mb-5 rounded-xl border px-4 py-3 text-xs flex items-center gap-2 ${
                isDark
                  ? "border-[#477894] bg-[#477894]/15 text-[#7fb8db]"
                  : "border-[#12202b]/30 bg-[#12202b]/10 text-[#12202b]"
              }`}
            >
              <CheckCircleIcon className="h-4 w-4 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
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

            {!forgotMode && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-medium opacity-80">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotMode(true);
                      setStatusMessage(null);
                    }}
                    className="text-[11px] font-medium opacity-65 hover:opacity-100 underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className={`w-full rounded-xl border px-3.5 py-2.5 pr-10 text-xs focus:outline-none ${inputCls}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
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
            )}

            <button
              type="submit"
              className={`w-full rounded-xl py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer ${
                isDark
                  ? "bg-[#477894] hover:bg-[#38627a]"
                  : "bg-[#12202b] hover:bg-[#38627a]"
              }`}
            >
              {forgotMode ? "Send Reset Link" : "Sign In"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-current/10 flex items-center justify-between text-xs">
            {forgotMode ? (
              <button
                type="button"
                onClick={() => {
                  setForgotMode(false);
                  setStatusMessage(null);
                }}
                className="font-medium underline cursor-pointer"
              >
                Back to Sign In
              </button>
            ) : (
              <>
                <span className="opacity-65">New to AdvocatePro?</span>
                <Link
                  href="/register"
                  className="font-semibold text-[#12202b] dark:text-[#7fb8db] hover:underline"
                >
                  Create an account
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <footer className="mx-auto w-full max-w-5xl text-center text-[11px] opacity-50">
        AdvocatePro &mdash; Demo Authentication (Supabase Auth ready)
      </footer>
    </main>
  );
}
