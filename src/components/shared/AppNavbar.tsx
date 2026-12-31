"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bars3Icon,
  CheckIcon,
  ChevronDownIcon,
  GlobeAltIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { RopeThemeToggle } from "@/components/shared/RopeThemeToggle";

const NAV_LANGUAGES = [
  { code: "en", short: "EN", label: "English" },
  { code: "hi", short: "HI", label: "हिन्दी · Hindi" },
  { code: "ta", short: "TA", label: "தமிழ் · Tamil" },
  { code: "kn", short: "KN", label: "ಕನ್ನಡ · Kannada" },
] as const;

const LANG_STORAGE_KEY = "advocatepro-language";

export const APP_NAV_ITEMS = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Workspace", href: "/workspace" },
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Request Demo", href: "/contact" },
];

interface AppNavbarProps {
  isDark: boolean;
  onToggleTheme?: () => void;
  /** Optional click hook (e.g., to stop audio before navigating away from /features) */
  onNavigate?: () => void;
  className?: string;
}

/**
 * Shared floating pill navigation bar used across Home and all feature/content pages,
 * with a responsive mobile drawer menu below `lg`.
 */
export function AppNavbar({
  isDark,
  onToggleTheme,
  onNavigate,
  className = "",
}: AppNavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [langCode, setLangCode] = useState<string>("en");
  const langRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && NAV_LANGUAGES.some((l) => l.code === saved)) {
      setLangCode(saved);
    }
    const onLangEvent = (e: Event) => {
      const code = (e as CustomEvent<string>).detail;
      if (code) setLangCode(code);
    };
    const onDocClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    window.addEventListener("advocatepro:language-change", onLangEvent);
    document.addEventListener("mousedown", onDocClick);
    return () => {
      window.removeEventListener("advocatepro:language-change", onLangEvent);
      document.removeEventListener("mousedown", onDocClick);
    };
  }, []);

  const handleSelectLanguage = (code: string) => {
    setLangCode(code);
    setLangOpen(false);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, code);
      } catch {
        // ignore
      }
      document.documentElement.lang = code;
      window.dispatchEvent(
        new CustomEvent("advocatepro:language-change", { detail: code })
      );
    }
  };

  const activeLang =
    NAV_LANGUAGES.find((l) => l.code === langCode) ?? NAV_LANGUAGES[0];

  const handleNavClick = () => {
    setMobileOpen(false);
    onNavigate?.();
  };

  return (
    <div className={`relative z-40 mx-auto w-full max-w-6xl ${className}`}>
      <header
        className={`rounded-3xl border px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-2 backdrop-blur-2xl transition-colors ${
          isDark
            ? "bg-[#13222e]/80 border-white/15 text-[#edf3f7] shadow-[0_12px_36px_rgba(0,0,0,0.35)]"
            : "bg-white/70 border-white/75 text-[#12202b] shadow-[0_12px_36px_rgba(44,82,108,0.12)]"
        }`}
      >
        <Link
          href="/#home-section"
          onClick={handleNavClick}
          className="flex items-center gap-2.5 sm:gap-3 shrink-0"
        >
          <div
            className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl p-1 shadow-sm ${
              isDark ? "bg-white/95" : "bg-white"
            }`}
          >
            <img
              src="/images/logo.png"
              alt="AdvocatePro"
              className="h-full w-full object-contain"
            />
          </div>
          <span className="text-sm sm:text-base font-semibold tracking-[0.12em] sm:tracking-[0.16em]">
            ADVOCATE<span className={isDark ? "text-[#60a5fa]" : "text-[#2563eb]"}>PRO</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {APP_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={handleNavClick}
                data-tour={item.label === "Workspace" ? "workspace-nav" : undefined}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? isDark
                      ? "text-[#7fb8db] font-semibold"
                      : "text-[#12202b] font-semibold"
                    : isDark
                      ? "text-white/75 hover:text-white"
                      : "text-[#12202b]/70 hover:text-[#12202b]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Compact Language & Audio Switcher */}
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              title="App & Audio Language"
              aria-label="Select App and Audio Language"
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                isDark
                  ? "border-white/15 bg-white/5 text-white/85 hover:bg-white/10"
                  : "border-[#12202b]/15 bg-white/60 text-[#12202b] hover:bg-white"
              }`}
            >
              <GlobeAltIcon className="h-3.5 w-3.5 opacity-75" />
              <span>{activeLang.short}</span>
              <ChevronDownIcon
                className={`h-3 w-3 opacity-60 transition-transform ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {langOpen && (
              <div
                className={`absolute right-0 mt-2 w-48 rounded-2xl border p-1.5 backdrop-blur-2xl shadow-2xl z-50 ${
                  isDark
                    ? "bg-[#13222e]/95 border-white/15 text-[#edf3f7]"
                    : "bg-white/95 border-black/10 text-[#12202b]"
                }`}
              >
                <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] opacity-55">
                  App &amp; Audio Language
                </p>
                {NAV_LANGUAGES.map((l) => {
                  const selected = l.code === langCode;
                  return (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => handleSelectLanguage(l.code)}
                      className={`w-full flex items-center justify-between rounded-xl px-2.5 py-2 text-xs transition-colors cursor-pointer ${
                        selected
                          ? isDark
                            ? "bg-[#5c92b3] text-white font-semibold"
                            : "bg-[#477894] text-white font-semibold"
                          : isDark
                            ? "hover:bg-white/10 text-white/85"
                            : "hover:bg-[#477894]/10 text-[#12202b]"
                      }`}
                    >
                      <span>{l.label}</span>
                      {selected && <CheckIcon className="h-3.5 w-3.5" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href="/login"
            onClick={handleNavClick}
            className={`hidden sm:inline-block text-xs sm:text-sm font-medium px-2.5 sm:px-3 py-1.5 transition-colors ${
              isDark
                ? "text-white/75 hover:text-white"
                : "text-black/75 hover:text-black"
            }`}
          >
            Login
          </Link>
          <Link
            href="/register"
            onClick={handleNavClick}
            className={`hidden lg:inline-block rounded-xl px-4 py-1.5 text-sm font-medium transition-colors text-white ${
              isDark
                ? "bg-[#5c92b3] hover:bg-[#4b7d9c]"
                : "bg-[#477894] hover:bg-[#38627a]"
            }`}
          >
            Sign up
          </Link>
          {onToggleTheme && (
            <RopeThemeToggle isDark={isDark} onToggle={onToggleTheme} inline />
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className={`lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
              isDark
                ? "border-white/15 bg-white/5 hover:bg-white/10"
                : "border-[#12202b]/15 bg-white/60 hover:bg-white"
            }`}
          >
            {mobileOpen ? (
              <XMarkIcon className="h-5 w-5" />
            ) : (
              <Bars3Icon className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Dropdown Menu */}
      {mobileOpen && (
        <div
          className={`lg:hidden mt-2 rounded-3xl border p-4 backdrop-blur-2xl shadow-xl ${
            isDark
              ? "bg-[#13222e]/95 border-white/15 text-[#edf3f7]"
              : "bg-white/95 border-white/80 text-[#12202b]"
          }`}
        >
          <nav className="grid grid-cols-2 gap-2">
            {APP_NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors ${
                    isActive
                      ? isDark
                        ? "bg-[#5c92b3]/25 text-[#7fb8db] font-semibold"
                        : "bg-[#477894]/15 text-[#12202b] font-semibold"
                      : isDark
                        ? "hover:bg-white/10 text-white/80"
                        : "hover:bg-[#12202b]/5 text-[#12202b]/80"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/login"
              onClick={handleNavClick}
              className={`sm:hidden rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors ${
                isDark
                  ? "hover:bg-white/10 text-white/80"
                  : "hover:bg-[#12202b]/5 text-[#12202b]/80"
              }`}
            >
              Login
            </Link>
            <Link
              href="/register"
              onClick={handleNavClick}
              className={`col-span-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-center text-white transition-colors ${
                isDark
                  ? "bg-[#5c92b3] hover:bg-[#4b7d9c]"
                  : "bg-[#477894] hover:bg-[#38627a]"
              }`}
            >
              Sign up
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
