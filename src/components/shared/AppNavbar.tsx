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
      className={`relative z-30 mx-auto w-full max-w-6xl rounded-3xl border px-5 sm:px-6 py-3.5 flex items-center justify-between backdrop-blur-2xl transition-colors ${
        isDark
          ? "bg-[#13222e]/75 border-white/15 text-[#edf3f7] shadow-[0_12px_36px_rgba(0,0,0,0.35)]"
          : "bg-white/65 border-white/75 text-[#12202b] shadow-[0_12px_36px_rgba(44,82,108,0.12)]"
      } ${className}`}
    >
      <Link
        href="/#home-section"
        onClick={onNavigate}
        className="flex items-center gap-3 shrink-0"
      >
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-xl font-bold text-sm tracking-wider text-white ${
            isDark ? "bg-[#5c92b3]" : "bg-[#477894]"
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
              ? "bg-[#5c92b3] hover:bg-[#4b7d9c]"
              : "bg-[#477894] hover:bg-[#38627a]"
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
