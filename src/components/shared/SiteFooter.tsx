"use client";

import Link from "next/link";
import { EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/outline";
import { tr, useAppLanguage } from "@/lib/transliteration";

interface SiteFooterProps {
  isDark: boolean;
}

const LEGAL_LINKS = [
  { label: "Terms of Use", href: "/legal/terms-of-use" },
  { label: "Privacy Policy", href: "/legal/privacy-policy" },
  { label: "MSA", href: "/legal/msa" },
  { label: "Enterprise Agreement", href: "/legal/enterprise-agreement" },
  { label: "Security", href: "/legal/security" },
];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/advocatepro/posts/?viewAsMember=true",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/advocatepro.in",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61589770690984#",
  },
];

export function SiteFooter({ isDark }: SiteFooterProps) {
  const lang = useAppLanguage();
  const muted = isDark ? "text-white/65" : "text-[#12202b]/65";
  const heading = isDark ? "text-[#7fb8db]" : "text-[#477894]";
  const linkClass = `text-xs sm:text-sm transition-colors ${
    isDark
      ? "text-white/75 hover:text-white"
      : "text-[#12202b]/75 hover:text-[#12202b]"
  }`;

  return (
    <footer
      id="about"
      className={`relative z-10 mx-auto w-full max-w-6xl mt-12 rounded-3xl border px-5 sm:px-8 py-7 sm:py-8 backdrop-blur-2xl transition-colors ${
        isDark
          ? "border-white/15 bg-[#13222e]/85 text-[#edf3f7]"
          : "border-white/80 bg-white/85 text-[#12202b] shadow-[0_14px_38px_rgba(44,82,108,0.1)]"
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
        {/* Brand & Contact Info */}
        <div className="max-w-md space-y-4">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-xl p-1 shadow-sm ${
                isDark ? "bg-white/95" : "bg-white border border-[#12202b]/10"
              }`}
            >
              <img
                src="/images/logo.png"
                alt="AdvocatePro"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-brand-serif text-lg sm:text-xl font-bold">
              Advocate<span className={isDark ? "text-[#60a5fa]" : "text-[#2563eb]"}>Pro</span>
            </span>
          </Link>

          <div className={`space-y-2.5 text-xs sm:text-sm ${muted}`}>
            <a
              href="mailto:hello@advocatepro.in"
              className="flex items-center gap-2.5 hover:underline"
            >
              <EnvelopeIcon className="h-4 w-4 shrink-0 opacity-75" />
              <span>hello@advocatepro.in</span>
            </a>

            <div className="flex items-start gap-2.5">
              <MapPinIcon className="h-4 w-4 shrink-0 mt-0.5 opacity-75" />
              <span className="leading-relaxed">
                749, 7th Cross, 14th Main Rd, Mico Layout, BTM Layout 2nd Stage,
                Bengaluru - 560076, Karnataka, India.
              </span>
            </div>
          </div>
        </div>

        {/* Legal & Trust Links */}
        <div className="space-y-3 md:min-w-[320px]">
          <p
            className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${heading}`}
          >
            {tr("Legal & Trust", lang)}
          </p>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2">
            {LEGAL_LINKS.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={linkClass}>
                  {tr(item.label, lang)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Copyright & Social Row */}
      <div className="mt-6 pt-5 border-t border-current/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
        <p className={muted}>
          &copy; 2026 AdvocatePro. All rights reserved by Legal AI Coding
          Private Limited.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
