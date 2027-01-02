"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bars3Icon,
  CheckIcon,
  ChevronDownIcon,
  GlobeAltIcon,
  SpeakerWaveIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { RopeThemeToggle } from "@/components/shared/RopeThemeToggle";
import { tr, SupportedLanguage } from "@/lib/transliteration";

const NAV_LANGUAGES = [
  { code: "en", short: "EN", label: "English" },
  { code: "hi", short: "HI", label: "हिन्दी" },
  { code: "ta", short: "TA", label: "தமிழ்" },
  { code: "kn", short: "KN", label: "ಕನ್ನಡ" },
  { code: "te", short: "TE", label: "తెలుగు" },
] as const;

const LANG_STORAGE_KEY = "advocatepro-language";
const AUDIO_LANG_STORAGE_KEY = "advocatepro-audio-language";

export const APP_NAV_ITEMS = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Workspace", href: "/workspace" },
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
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
  const [audioLangCode, setAudioLangCode] = useState<string>("en");
  const langRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && NAV_LANGUAGES.some((l) => l.code === saved)) {
      setLangCode(saved);
    }
    const savedAudio = window.localStorage.getItem(AUDIO_LANG_STORAGE_KEY);
    if (savedAudio && NAV_LANGUAGES.some((l) => l.code === savedAudio)) {
      setAudioLangCode(savedAudio);
    } else if (saved && NAV_LANGUAGES.some((l) => l.code === saved)) {
      setAudioLangCode(saved);
    }
    const onLangEvent = (e: Event) => {
      const code = (e as CustomEvent<string>).detail;
      if (code) setLangCode(code);
    };
    const onAudioLangEvent = (e: Event) => {
      const code = (e as CustomEvent<string>).detail;
      if (code) setAudioLangCode(code);
    };
    const onDocClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    window.addEventListener("advocatepro:language-change", onLangEvent);
    window.addEventListener("advocatepro:audio-language-change", onAudioLangEvent);
    document.addEventListener("mousedown", onDocClick);
    return () => {
      window.removeEventListener("advocatepro:language-change", onLangEvent);
      window.removeEventListener("advocatepro:audio-language-change", onAudioLangEvent);
      document.removeEventListener("mousedown", onDocClick);
    };
  }, []);

  const handleSelectLanguage = (code: string) => {
    setLangCode(code);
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

  const handleSelectAudioLanguage = (code: string) => {
    setAudioLangCode(code);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(AUDIO_LANG_STORAGE_KEY, code);
      } catch {
        // ignore
      }
      window.dispatchEvent(
        new CustomEvent("advocatepro:audio-language-change", { detail: code })
      );
    }
  };

  const activeLang =
    NAV_LANGUAGES.find((l) => l.code === langCode) ?? NAV_LANGUAGES[0];
  const activeAudioLang =
    NAV_LANGUAGES.find((l) => l.code === audioLangCode) ?? NAV_LANGUAGES[0];

  const handleNavClick = () => {
    setMobileOpen(false);
    onNavigate?.();
  };

  return (
    <div
      className={`relative z-40 mx-auto flex flex-col items-center w-full max-w-7xl ${className}`}
    >
      <header
        className={`w-full lg:w-fit rounded-2xl sm:rounded-3xl border px-3 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between gap-1.5 sm:gap-3 xl:gap-5 backdrop-blur-2xl transition-colors ${
          isDark
            ? "bg-[#13222e]/80 border-white/15 text-[#edf3f7] shadow-[0_12px_36px_rgba(0,0,0,0.35)]"
            : "bg-white/70 border-white/75 text-[#12202b] shadow-[0_12px_36px_rgba(44,82,108,0.12)]"
        }`}
      >
        <Link
          href="/#home-section"
          onClick={handleNavClick}
          className="flex items-center gap-2 sm:gap-2.5 shrink-0"
        >
          <div
            className={`flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl p-1 shadow-sm ${
              isDark ? "bg-white/95" : "bg-white"
            }`}
          >
            <img
              src="/images/logo.png"
              alt="AdvocatePro"
              className="h-full w-full object-contain"
            />
          </div>
          <span className="font-brand-serif text-base sm:text-xl font-bold whitespace-nowrap">
            Advocate<span className={isDark ? "text-[#60a5fa]" : "text-[#2563eb]"}>Pro</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-2.5 xl:gap-4">
          {APP_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={handleNavClick}
                data-tour={item.label === "Workspace" ? "workspace-nav" : undefined}
                className={`whitespace-nowrap shrink-0 text-[12.5px] xl:text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? isDark
                      ? "text-[#7fb8db] font-semibold"
                      : "text-[#12202b] font-semibold"
                    : isDark
                      ? "text-white/75 hover:text-white"
                      : "text-[#12202b]/70 hover:text-[#12202b]"
                }`}
              >
                {tr(item.label, langCode as SupportedLanguage)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <Link
            key="nav-login"
            href="/login"
            onClick={handleNavClick}
            data-no-transliterate="true"
            className={`hidden sm:inline-block whitespace-nowrap text-sm font-medium px-2.5 py-1.5 transition-colors ${
              isDark
                ? "text-white/75 hover:text-white"
                : "text-black/75 hover:text-black"
            }`}
          >
            {tr("Login", langCode as SupportedLanguage)}
          </Link>
          <Link
            key="nav-signup"
            href="/register"
            onClick={handleNavClick}
            data-no-transliterate="true"
            className={`hidden lg:inline-block whitespace-nowrap rounded-xl px-4 py-1.5 text-sm font-medium transition-colors text-white ${
              isDark
                ? "bg-[#5c92b3] hover:bg-[#4b7d9c]"
                : "bg-[#477894] hover:bg-[#38627a]"
            }`}
          >
            {tr("Sign up", langCode as SupportedLanguage)}
          </Link>
          {onToggleTheme && (
            <RopeThemeToggle isDark={isDark} onToggle={onToggleTheme} inline />
          )}

          {/* Compact Language & Audio Switcher (right of theme toggle) */}
          <div
            key="nav-lang"
            ref={langRef}
            data-no-transliterate="true"
            className="relative"
          >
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
                className={`absolute right-0 mt-2 w-56 sm:w-60 max-w-[calc(100vw-2rem)] rounded-2xl border p-2.5 shadow-[0_20px_50px_rgba(10,20,35,0.28)] z-[80] space-y-2.5 ${
                  isDark
                    ? "bg-[#0f1d28] border-white/15 text-[#edf3f7]"
                    : "bg-white border-black/10 text-[#12202b]"
                }`}
              >
                {/* Section 1: App Language */}
                <div>
                  <p className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] opacity-60">
                    <GlobeAltIcon className="h-3 w-3" />
                    <span>App Language</span>
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {NAV_LANGUAGES.map((l) => {
                      const selected = l.code === langCode;
                      return (
                        <button
                          key={`app-${l.code}`}
                          type="button"
                          onClick={() => handleSelectLanguage(l.code)}
                          className={`flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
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
                          {selected && <CheckIcon className="h-3 w-3" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Section 2: Audio Language */}
                <div className="pt-2 border-t border-current/10">
                  <p className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] opacity-60">
                    <SpeakerWaveIcon className="h-3 w-3" />
                    <span>Audio Language</span>
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {NAV_LANGUAGES.map((l) => {
                      const selected = l.code === audioLangCode;
                      return (
                        <button
                          key={`audio-${l.code}`}
                          type="button"
                          onClick={() => handleSelectAudioLanguage(l.code)}
                          className={`flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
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
                          {selected && <CheckIcon className="h-3 w-3" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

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
          className={`lg:hidden mt-2 w-full rounded-3xl border p-4 shadow-xl ${
            isDark
              ? "bg-[#0f1d28] border-white/15 text-[#edf3f7]"
              : "bg-white border-black/10 text-[#12202b]"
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
                  {tr(item.label, langCode as SupportedLanguage)}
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
              {tr("Login", langCode as SupportedLanguage)}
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
              {tr("Sign up", langCode as SupportedLanguage)}
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
