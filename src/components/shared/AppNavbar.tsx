"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RopeThemeToggle } from "@/components/shared/RopeThemeToggle";

export const APP_NAV_ITEMS = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Workspace", href: "/workspace" },
  { label: "About Us", href: "/about" },
  { label: "Stress Buster", href: "/stress-buster" },
  { label: "Testimonials", href: "/testimonials" },
];

interface AppNavbarProps {
  isDark: boolean;
  onToggleTheme?: () => void;
  /** Optional click hook (e.g., to stop audio before navigating away from /features) */
  onNavigate?: () => void;
  className?: string;
}

/**
 * Shared floating pill navigation bar used across Home and all feature/content pages.
 */
export function AppNavbar({
  isDark,
  onToggleTheme,
  onNavigate,
  className = "",
}: AppNavbarProps) {
  const pathname = usePathname();

  return (
    <header
      className={`relative z-30 mx-auto w-full max-w-6xl rounded-2xl border px-5 sm:px-6 py-3.5 flex items-center justify-between transition-colors ${
        isDark
          ? "bg-[#181917] border-[#2a2b28] text-[#f3f2ec]"
          : "bg-[#fbfaf6] border-[#e4e1d6] text-[#191a18]"
      } ${className}`}
    >
      <Link
        href="/#home-section"
        onClick={onNavigate}
        className="flex items-center gap-3 shrink-0"
      >
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-xl font-bold text-sm tracking-wider text-white ${
            isDark ? "bg-[#1f7a58]" : "bg-[#156145]"
          }`}
        >
          AP
        </div>
        <span className="text-base font-semibold tracking-[0.16em]">
          ADVOCATEPRO
        </span>
      </Link>

      <nav className="hidden lg:flex items-center gap-6">
        {APP_NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              data-tour={item.label === "Workspace" ? "workspace-nav" : undefined}
              className={`text-sm font-medium transition-colors ${
                isActive
                  ? isDark
                    ? "text-[#3ca37c] font-semibold"
                    : "text-[#156145] font-semibold"
                  : isDark
                    ? "text-white/70 hover:text-white"
                    : "text-black/70 hover:text-black"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <Link
          href="/login"
          onClick={onNavigate}
          className={`text-xs sm:text-sm font-medium px-2.5 sm:px-3 py-1.5 transition-colors ${
            isDark
              ? "text-white/75 hover:text-white"
              : "text-black/75 hover:text-black"
          }`}
        >
          Login
        </Link>
        <Link
          href="/register"
          onClick={onNavigate}
          className={`rounded-xl px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors text-white ${
            isDark
              ? "bg-[#1f7a58] hover:bg-[#196649]"
              : "bg-[#156145] hover:bg-[#114f38]"
          }`}
        >
          Register
        </Link>
        {onToggleTheme && (
          <RopeThemeToggle isDark={isDark} onToggle={onToggleTheme} inline />
        )}
      </div>
    </header>
  );
}
