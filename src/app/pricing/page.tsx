"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckIcon } from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { PageLegalArtworks } from "@/components/shared/LegalArtworkSuite";

const plans = [
  {
    name: "Starter",
    price: "₹999",
    period: "/ month",
    description: "Essential AI legal assistance for solo practitioners.",
    features: [
      "Up to 25 document analyses / month",
      "Executive summaries & email drafts",
      "PDF & DOCX export",
      "Standard processing speed",
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "₹2,499",
    period: "/ month",
    description: "Full advocate workspace for active legal practices.",
    features: [
      "Unlimited document analyses & redlines",
      "Priority AI processing & drafting",
      "My Files & My Cases organisation",
      "Advocate Stress Buster access",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Dedicated security and scale for law firms & teams.",
    features: [
      "Multi-advocate team workspaces",
      "Custom case templates & compliance rules",
      "Dedicated support & SLA",
      "Razorpay / custom invoicing",
    ],
    highlighted: false,
  },
];

export default function PricingPage() {
  const [isDark, setIsDark] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden px-6 py-10 transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <PageLegalArtworks isDark={isDark} leftMotif="hourglass" rightMotif="contract" />
      <div className="relative z-10 mx-auto max-w-6xl">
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
            AdvocatePro Plans
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Choose Your Plan
          </h1>
          <p className="mt-3 text-sm sm:text-base opacity-65 max-w-xl mx-auto">
            Unlock unlimited legal drafting, clause analysis, and case
            organisation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-7 flex flex-col justify-between transition-all ${
                plan.highlighted
                  ? isDark
                    ? "border-white bg-white/[0.04]"
                    : "border-black bg-black/[0.02]"
                  : isDark
                    ? "border-white/15"
                    : "border-black/15"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-lg font-semibold">{plan.name}</h2>
                  {plan.highlighted && (
                    <span
                      className={`rounded-full px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                        isDark ? "bg-white text-black" : "bg-black text-white"
                      }`}
                    >
                      Popular
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-xs opacity-60">{plan.period}</span>
                  )}
                </div>

                <p className="text-xs opacity-65 mb-6">{plan.description}</p>

                <ul className="space-y-2.5 text-xs mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckIcon className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPlan(plan.name)}
                className={`w-full rounded-xl py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  plan.highlighted
                    ? isDark
                      ? "bg-[#477894] text-white hover:bg-[#38627a]"
                      : "bg-[#12202b] text-white hover:bg-[#38627a]"
                    : isDark
                      ? "border border-white/15 hover:bg-[#477894] hover:text-white"
                      : "border border-[#dcd9cd] hover:bg-[#12202b] hover:text-white"
                }`}
              >
                {selectedPlan === plan.name
                  ? "Selected (Razorpay Ready)"
                  : `Select ${plan.name}`}
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
