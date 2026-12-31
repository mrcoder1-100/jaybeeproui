"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircleIcon,
  GlobeAltIcon,
  MapPinIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

export type SupportedLanguage = "en" | "hi" | "ta" | "kn";

const LANGUAGES: { code: SupportedLanguage; label: string; native: string }[] = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
];

const LANG_STORAGE_KEY = "advocatepro-language";
const LOC_STORAGE_KEY = "advocatepro-location";

type LocationState = "prompt" | "requesting" | "granted" | "denied" | "off";

interface LocationLanguagePromptProps {
  isDark: boolean;
}

export function LocationLanguagePrompt({ isDark }: LocationLanguagePromptProps) {
  const [visible, setVisible] = useState(false);
  const [afterIntro, setAfterIntro] = useState(false);
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>("en");
  const [locationState, setLocationState] = useState<LocationState>("prompt");
  const requestedLocRef = useRef(false);

  const requestBrowserLocation = () => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      return;
    }
    setLocationState("requesting");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocationState("granted");
        try {
          window.localStorage.setItem(
            LOC_STORAGE_KEY,
            JSON.stringify({
              status: "granted",
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
            })
          );
        } catch {
          // ignore storage errors
        }
      },
      (err) => {
        const blocked = err.code === err.PERMISSION_DENIED;
        setLocationState(blocked ? "denied" : "prompt");
        if (blocked) {
          try {
            window.localStorage.setItem(
              LOC_STORAGE_KEY,
              JSON.stringify({ status: "denied" })
            );
          } catch {
            // ignore storage errors
          }
        }
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const handleTurnOffLocation = () => {
    setLocationState("off");
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(
          LOC_STORAGE_KEY,
          JSON.stringify({ status: "off" })
        );
      } catch {
        // ignore storage errors
      }
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const savedLang = window.localStorage.getItem(
      LANG_STORAGE_KEY
    ) as SupportedLanguage | null;

    if (savedLang && LANGUAGES.some((l) => l.code === savedLang)) {
      setSelectedLang(savedLang);
      document.documentElement.lang = savedLang;
    }
    setVisible(true);

    let savedLocStatus: string | null = null;
    try {
      const raw = window.localStorage.getItem(LOC_STORAGE_KEY);
      if (raw) {
        savedLocStatus = (JSON.parse(raw) as { status?: string }).status ?? null;
      }
    } catch {
      // ignore
    }

    if (savedLocStatus === "off") {
      setLocationState("off");
    } else if ("geolocation" in navigator) {
      if (!requestedLocRef.current) {
        requestedLocRef.current = true;
        requestBrowserLocation();
      }

      const triggerOnGesture = () => {
        if ("permissions" in navigator) {
          navigator.permissions
            .query({ name: "geolocation" })
            .then((status) => {
              if (status.state === "prompt") {
                requestBrowserLocation();
              } else if (status.state === "denied") {
                setLocationState("denied");
              }
            })
            .catch(() => {
              requestBrowserLocation();
            });
        }
      };
      window.addEventListener("pointerdown", triggerOnGesture, { once: true });
    }

    const checkIntroPassed = () => {
      const passed = window.scrollY > window.innerHeight * 0.45;
      setAfterIntro(passed);
    };
    checkIntroPassed();
    window.addEventListener("scroll", checkIntroPassed, { passive: true });
    window.addEventListener("resize", checkIntroPassed);

    const onLangChange = (e: Event) => {
      const code = (e as CustomEvent<SupportedLanguage>).detail;
      if (code && LANGUAGES.some((l) => l.code === code)) {
        setSelectedLang(code);
      }
    };
    window.addEventListener("advocatepro:language-change", onLangChange);

    return () => {
      window.removeEventListener("scroll", checkIntroPassed);
      window.removeEventListener("resize", checkIntroPassed);
      window.removeEventListener("advocatepro:language-change", onLangChange);
    };
  }, []);

  const handleConfirmLanguage = (code: SupportedLanguage) => {
    setSelectedLang(code);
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
    setVisible(false);
  };

  if (!visible || !afterIntro) return null;

  const cardCls = `w-full rounded-3xl border p-5 backdrop-blur-2xl shadow-[0_24px_60px_rgba(11,20,28,0.28)] transition-colors ${
    isDark
      ? "bg-[#13222e]/95 border-white/15 text-[#edf3f7]"
      : "bg-white/95 border-white/80 text-[#12202b]"
  }`;

  return (
    <div
      role="dialog"
      aria-label="Language and Location Preferences"
      className="fixed top-1/2 -translate-y-1/2 right-4 sm:right-6 z-50 w-[calc(100%-2rem)] sm:w-[390px] space-y-3"
    >
      {/* Card 1: Language Preference */}
      <div className={cardCls}>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                isDark
                  ? "bg-white/10 text-[#7fb8db]"
                  : "bg-[#477894]/10 text-[#477894]"
              }`}
            >
              <GlobeAltIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight">
                Language Preference
              </p>
              <p className="text-xs opacity-65">
                Choose your preferred language
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Close preference prompt"
            className="rounded-lg p-1 opacity-60 hover:opacity-100 cursor-pointer"
          >
            <XMarkIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {LANGUAGES.map((lang) => {
            const active = selectedLang === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleConfirmLanguage(lang.code)}
                className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                  active
                    ? isDark
                      ? "border-[#5c92b3] bg-[#477894]/25 font-semibold"
                      : "border-[#477894] bg-[#477894]/10 font-semibold"
                    : isDark
                      ? "border-white/10 bg-white/5 hover:bg-white/10"
                      : "border-black/10 bg-black/[0.02] hover:bg-black/5"
                }`}
              >
                <span>
                  <span className="block leading-tight">{lang.label}</span>
                  <span className="block text-xs opacity-65">{lang.native}</span>
                </span>
                {active && (
                  <CheckCircleIcon
                    className={`h-4 w-4 shrink-0 ${
                      isDark ? "text-[#7fb8db]" : "text-[#477894]"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Card 2: Separate Location Access Card */}
      <div className={cardCls}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                isDark
                  ? "bg-white/10 text-[#7fb8db]"
                  : "bg-[#477894]/10 text-[#477894]"
              }`}
            >
              <MapPinIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-tight">
                Location Access
              </p>
              <p className="text-xs opacity-70 truncate">
                {locationState === "granted"
                  ? "Location is enabled"
                  : locationState === "off"
                    ? "Location is turned off"
                    : locationState === "denied"
                      ? "Blocked in browser — allow from address bar"
                      : locationState === "requesting"
                        ? "Requesting browser location..."
                        : "Allow location for nearby courts"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {locationState === "granted" ? (
              <button
                type="button"
                onClick={handleTurnOffLocation}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isDark
                    ? "border-white/20 bg-white/5 hover:bg-white/10 text-white"
                    : "border-black/15 bg-black/5 hover:bg-black/10 text-[#12202b]"
                }`}
              >
                Turn Off
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={requestBrowserLocation}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer ${
                    isDark
                      ? "bg-[#5c92b3] hover:bg-[#4b7d9c]"
                      : "bg-[#12202b] hover:bg-[#38627a]"
                  }`}
                >
                  Allow
                </button>
                {locationState !== "off" && (
                  <button
                    type="button"
                    onClick={handleTurnOffLocation}
                    className={`rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isDark
                        ? "border-white/15 hover:bg-white/10 text-white/80"
                        : "border-black/15 hover:bg-black/5 text-[#12202b]/80"
                    }`}
                  >
                    Turn Off
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
