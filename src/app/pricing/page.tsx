"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckIcon } from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { PageSideImages } from "@/components/shared/PageSideImages";
import { tr, useAppLanguage } from "@/lib/transliteration";

const plans = [
  {
    slug: "case-intelligence",
    name: "Case Intelligence With Display Board",
    price: "₹999",
    period: "+ GST / month",
    description:
      "Real-time case tracking synced with live court display boards and hearing alerts.",
    features: [
      "Live court hall item number tracking",
      "Early alerts before your matter is called",
      "Case summaries & hearing timeline sync",
      "Linked directly inside your AI Workspace",
    ],
    highlighted: false,
  },
  {
    slug: "caas",
    name: "CAAS",
    price: "₹1,999",
    period: "incl. GST / month",
    description:
      "Call Answering As A Service — never miss client calls while arguing in court.",
    features: [
      "Automated AI client call answering",
      "Real-time case context & inquiry logging",
      "Instant call summary synced to your desk",
      "WhatsApp follow-up link for client notices",
    ],
    highlighted: false,
  },
  {
    slug: "bundle",
    name: "Bundle",
    price: "₹1,999",
    period: "with GST / month",
    description:
      "Complete AdvocatePro suite — Case Intelligence, CAAS, and full AI Workspace together.",
    features: [
      "Case Intelligence with Live Court Display Boards",
      "Call Answering As A Service (CAAS)",
      "Unlimited document analyses & drafting",
      "WhatsApp Anywhere Access & Priority Support",
    ],
    highlighted: true,
  },
];

export default function PricingPage() {
  const [isDark, setIsDark] = useState(false);
  const lang = useAppLanguage();

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden px-4 sm:px-6 py-8 sm:py-10 transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <PageSideImages
        isDark={isDark}
        leftSrc="/images/blog/corporate-trade.jpg"
        leftAlt="Corporate Agreements & Retainers"
        rightSrc="/images/sides/pricing-scales-ledger.jpg"
        rightAlt="Brass Scales of Justice & Legal Folios"
      />
      <div className="relative z-40 mx-auto max-w-6xl">
        <AppNavbar
          isDark={isDark}
          onToggleTheme={() => {
            const next = !isDark;
            setIsDark(next);
            applyTheme(next);
          }}
          className="mb-10"
        />
      </div>
      <div className="relative z-10 mx-auto max-w-5xl">

        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-60 mb-3">
            {tr("AdvocatePro Plans", lang)}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            {tr("Choose Your Plan", lang)}
          </h1>
          <p className="mt-3 text-base sm:text-lg opacity-75 max-w-xl mx-auto">
            {tr(
              "Unlock unlimited legal drafting, clause analysis, and case organisation.",
              lang
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border-[1.5px] p-7 flex flex-col justify-between transition-all ${
                isDark
                  ? "border-white/80 bg-white/[0.04]"
                  : "border-black/85 bg-black/[0.02]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h2 className="text-2xl font-semibold leading-snug">
                    {tr(plan.name, lang)}
                  </h2>
                  {plan.highlighted && (
                    <span
                      className={`shrink-0 rounded-full px-3 py-0.5 text-xs font-semibold uppercase tracking-wider ${
                        isDark ? "bg-white text-black" : "bg-black text-white"
                      }`}
                    >
                      {tr("Popular", lang)}
                    </span>
                  )}
                </div>

                {plan.highlighted && (
                  <div className="mb-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${
                        isDark
                          ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                          : "border-emerald-600/35 bg-emerald-500/15 text-emerald-800"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {tr("Promotional Offer", lang)}
                    </span>
                  </div>
                )}

                <div className="flex items-baseline gap-1.5 mb-3">
                  <span
                    className={`text-4xl sm:text-5xl font-bold ${
                      isDark ? "text-white" : "text-black"
                    }`}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-base opacity-75">
                      {tr(plan.period, lang)}
                    </span>
                  )}
                </div>

                <p className="text-base opacity-80 mb-6 leading-relaxed">
                  {tr(plan.description, lang)}
                </p>

                <ul className="space-y-3 text-base mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckIcon className="h-5 w-5 shrink-0 mt-0.5" />
                      <span>{tr(feat, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/checkout?plan=${plan.slug}`}
                className={`w-full text-center block rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                  isDark
                    ? "bg-[#477894] text-white border-[1.5px] border-[#5c92b3] hover:bg-[#38627a]"
                    : "bg-[#12202b] text-white border-[1.5px] border-[#12202b] hover:bg-[#38627a] hover:border-[#38627a]"
                }`}
              >
                {tr(`Select ${plan.name}`, lang)}
              </Link>
            </div>
          ))}
        </div>

        {/* Custom Enterprises (For larger firms) */}
        <div
          className={`mt-8 rounded-3xl border p-7 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 backdrop-blur-xl ${
            isDark
              ? "bg-[#13222e]/85 border-white/15 text-[#edf3f7]"
              : "bg-white/95 border-white/75 text-[#12202b]"
          }`}
        >
          <div className="text-center sm:text-left">
            <span
              className={`inline-block text-[10px] font-semibold uppercase tracking-[0.18em] mb-1.5 ${
                isDark ? "text-[#7fb8db]" : "text-[#477894]"
              }`}
            >
              {tr("For Larger Firms", lang)}
            </span>
            <h2 className="font-editorial text-2xl font-bold tracking-tight">
              {tr("Custom Enterprises", lang)}
            </h2>
            <p className="mt-1 text-xs sm:text-sm opacity-70 max-w-xl">
              {tr(
                "Multi-advocate team workspaces, custom case templates, dedicated SLA, and tailored firm-wide deployment.",
                lang
              )}
            </p>
          </div>

          <Link
            href="/contact"
            className={`shrink-0 inline-flex items-center justify-center rounded-2xl px-8 py-4 text-sm sm:text-base font-semibold text-white transition-all hover:scale-[1.02] shadow-sm ${
              isDark
                ? "bg-[#5c92b3] hover:bg-[#4b7d9c]"
                : "bg-[#12202b] hover:bg-[#38627a]"
            }`}
          >
            {tr("Contact Sales", lang)} &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
