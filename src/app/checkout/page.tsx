"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  LockClosedIcon,
  ShieldCheckIcon,
  CreditCardIcon,
  QrCodeIcon,
  BuildingLibraryIcon,
} from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";

interface CheckoutPlan {
  slug: string;
  name: string;
  tagline: string;
  baseAmount: string;
  gstAmount: string;
  totalAmount: string;
  gstNote: string;
  features: string[];
}

const PLAN_MAP: Record<string, CheckoutPlan> = {
  "case-intelligence": {
    slug: "case-intelligence",
    name: "Case Intelligence With Display Board",
    tagline: "Monthly Subscription · Live Court Tracking",
    baseAmount: "₹999.00",
    gstAmount: "₹179.82",
    totalAmount: "₹1,178.82",
    gstNote: "18% GST added",
    features: [
      "Live court hall item number tracking",
      "Early alerts before your matter is called",
      "Case summaries & hearing timeline sync",
    ],
  },
  caas: {
    slug: "caas",
    name: "CAAS (Call Answering As A Service)",
    tagline: "Monthly Subscription · AI Voice System",
    baseAmount: "₹1,694.07",
    gstAmount: "₹304.93",
    totalAmount: "₹1,999.00",
    gstNote: "18% GST included",
    features: [
      "Automated AI client call answering",
      "Real-time case context & inquiry logging",
      "Instant call summary synced to your desk",
    ],
  },
  bundle: {
    slug: "bundle",
    name: "AdvocatePro Bundle",
    tagline: "Monthly Subscription · Complete Legal OS",
    baseAmount: "₹1,694.07",
    gstAmount: "₹304.93",
    totalAmount: "₹1,999.00",
    gstNote: "18% GST included",
    features: [
      "Case Intelligence with Live Court Display Boards",
      "Call Answering As A Service (CAAS)",
      "Unlimited document analyses & WhatsApp access",
    ],
  },
};

type PayMethod = "upi" | "card" | "netbanking";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const planSlug = searchParams.get("plan") || "case-intelligence";
  const plan = PLAN_MAP[planSlug] ?? PLAN_MAP["case-intelligence"];

  const [isDark, setIsDark] = useState(false);
  const [method, setMethod] = useState<PayMethod>("upi");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gstin, setGstin] = useState("");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [bank, setBank] = useState("HDFC Bank");
  const [processing, setProcessing] = useState(false);
  const [paidTxnId, setPaidTxnId] = useState<string | null>(null);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setPaidTxnId(`TXN_AP_${Date.now().toString().slice(-8)}`);
    }, 1100);
  };

  const surface = isDark
    ? "bg-[#13222e]/85 border-white/15 text-[#edf3f7]"
    : "bg-white/90 border-white/75 text-[#12202b]";

  const inputCls = isDark
    ? "w-full rounded-xl border border-white/15 bg-[#0b141c]/85 px-3.5 py-2.5 text-xs sm:text-sm text-[#edf3f7] placeholder:text-white/35 focus:border-[#7fb8db] outline-none"
    : "w-full rounded-xl border border-[#12202b]/15 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#12202b] placeholder:text-[#12202b]/40 focus:border-[#477894] outline-none";

  const labelCls = `block text-[10px] font-semibold uppercase tracking-[0.15em] mb-1.5 ${
    isDark ? "text-[#7fb8db]" : "text-[#35637d]"
  }`;

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden px-4 sm:px-6 py-6 sm:py-8 transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <div className="relative z-30 mx-auto max-w-6xl mb-10">
        <AppNavbar
          isDark={isDark}
          onToggleTheme={() => {
            const next = !isDark;
            setIsDark(next);
            applyTheme(next);
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl pb-16">
        <Link
          href="/pricing"
          className="inline-flex items-center gap-1.5 text-xs font-medium opacity-70 hover:opacity-100 mb-6"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          <span>Back to Pricing</span>
        </Link>

        {paidTxnId ? (
          <div
            className={`mx-auto max-w-xl rounded-3xl border p-8 sm:p-10 text-center space-y-5 backdrop-blur-xl ${surface}`}
          >
            <CheckCircleIcon
              className={`h-12 w-12 mx-auto ${
                isDark ? "text-[#7fb8db]" : "text-[#477894]"
              }`}
            />
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] opacity-60">
                Payment Confirmed
              </span>
              <h1 className="font-editorial text-3xl font-bold mt-1">
                Subscription Activated
              </h1>
              <p className="mt-2 text-xs sm:text-sm opacity-75">
                Your <strong>{plan.name}</strong> plan is now active. A GST
                tax invoice has been sent to <strong>{email}</strong>.
              </p>
            </div>

            <div
              className={`rounded-2xl border p-4 text-left text-xs space-y-2 ${
                isDark
                  ? "border-white/10 bg-black/25"
                  : "border-[#12202b]/10 bg-[#f6f9fb]"
              }`}
            >
              <div className="flex justify-between">
                <span className="opacity-65">Transaction Reference</span>
                <span className="font-mono font-semibold">{paidTxnId}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-65">Plan</span>
                <span className="font-semibold">{plan.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-65">Amount Paid</span>
                <span className="font-semibold">{plan.totalAmount}</span>
              </div>
            </div>

            <Link
              href="/workspace"
              className={`inline-flex items-center justify-center rounded-xl px-7 py-3 text-xs sm:text-sm font-semibold text-white transition-colors ${
                isDark
                  ? "bg-[#5c92b3] hover:bg-[#4b7d9c]"
                  : "bg-[#477894] hover:bg-[#38627a]"
              }`}
            >
              Open AI Workspace &rarr;
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Order Summary */}
            <div
              className={`lg:col-span-5 rounded-3xl border p-6 sm:p-7 space-y-6 backdrop-blur-xl ${surface}`}
            >
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] opacity-60">
                  Order Summary
                </p>
                <h1 className="font-editorial text-2xl font-bold mt-1">
                  {plan.name}
                </h1>
                <p className="text-xs opacity-65 mt-1">{plan.tagline}</p>
              </div>

              <ul className="space-y-2 text-xs">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircleIcon
                      className={`h-4 w-4 shrink-0 mt-0.5 ${
                        isDark ? "text-[#7fb8db]" : "text-[#477894]"
                      }`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-current/10 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="opacity-70">Subtotal</span>
                  <span className="font-medium">{plan.baseAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">GST (18%)</span>
                  <span className="font-medium">{plan.gstAmount}</span>
                </div>
                <div className="pt-2.5 border-t border-current/10 flex justify-between items-baseline">
                  <span className="text-sm font-semibold">Total Payable</span>
                  <div className="text-right">
                    <span
                      className={`text-2xl font-bold ${
                        isDark ? "text-[#7fb8db]" : "text-[#477894]"
                      }`}
                    >
                      {plan.totalAmount}
                    </span>
                    <p className="text-[10px] opacity-55">{plan.gstNote}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2 text-[11px] opacity-65">
                <ShieldCheckIcon className="h-4 w-4 shrink-0" />
                <span>256-bit encrypted checkout &middot; Instant GST invoice</span>
              </div>
            </div>

            {/* Right: Payment Details */}
            <form
              onSubmit={handlePay}
              className={`lg:col-span-7 rounded-3xl border p-6 sm:p-8 space-y-6 backdrop-blur-xl ${surface}`}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-xl font-bold">
                  Payment Details
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium opacity-65">
                  <LockClosedIcon className="h-3.5 w-3.5" />
                  Secure Checkout
                </span>
              </div>

              {/* Billing Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pay-email" className={labelCls}>
                    Billing Email
                  </label>
                  <input
                    id="pay-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="advocate@chambers.in"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="pay-phone" className={labelCls}>
                    Mobile Number
                  </label>
                  <input
                    id="pay-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pay-gstin" className={labelCls}>
                  Firm GSTIN (Optional)
                </label>
                <input
                  id="pay-gstin"
                  type="text"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value.toUpperCase())}
                  placeholder="29ABCDE1234F1Z5"
                  className={inputCls}
                />
              </div>

              {/* Method Tabs */}
              <div>
                <p className={labelCls}>Select Payment Method</p>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: "upi" as const, label: "UPI / QR", icon: QrCodeIcon },
                    { id: "card" as const, label: "Card", icon: CreditCardIcon },
                    {
                      id: "netbanking" as const,
                      label: "NetBanking",
                      icon: BuildingLibraryIcon,
                    },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = method === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setMethod(tab.id)}
                        className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold cursor-pointer transition-colors ${
                          active
                            ? isDark
                              ? "border-[#7fb8db] bg-[#5c92b3]/20 text-white"
                              : "border-[#477894] bg-[#477894]/10 text-[#12202b]"
                            : isDark
                              ? "border-white/15 opacity-70 hover:opacity-100"
                              : "border-[#12202b]/15 opacity-70 hover:opacity-100"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Method Fields */}
              {method === "upi" && (
                <div className="space-y-3">
                  <div>
                    <label htmlFor="upi-id" className={labelCls}>
                      UPI ID (GPay, PhonePe, Paytm, BHIM)
                    </label>
                    <input
                      id="upi-id"
                      type="text"
                      required
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@okhdfcbank"
                      className={inputCls}
                    />
                  </div>
                </div>
              )}

              {method === "card" && (
                <div className="space-y-3">
                  <div>
                    <label htmlFor="card-num" className={labelCls}>
                      Card Number
                    </label>
                    <input
                      id="card-num"
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4532 •••• •••• 8910"
                      className={inputCls}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="card-exp" className={labelCls}>
                        Expiry (MM/YY)
                      </label>
                      <input
                        id="card-exp"
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="08/29"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="card-cvv" className={labelCls}>
                        CVV
                      </label>
                      <input
                        id="card-cvv"
                        type="password"
                        required
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="•••"
                        className={inputCls}
                      />
                    </div>
                  </div>
                </div>
              )}

              {method === "netbanking" && (
                <div>
                  <label htmlFor="netbank" className={labelCls}>
                    Select Your Bank
                  </label>
                  <select
                    id="netbank"
                    value={bank}
                    onChange={(e) => setBank(e.target.value)}
                    className={inputCls}
                  >
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>State Bank of India</option>
                    <option>Axis Bank</option>
                    <option>Kotak Mahindra Bank</option>
                  </select>
                </div>
              )}

              <button
                type="submit"
                disabled={processing}
                className={`w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-colors cursor-pointer disabled:opacity-60 ${
                  isDark
                    ? "bg-[#5c92b3] hover:bg-[#4b7d9c]"
                    : "bg-[#477894] hover:bg-[#38627a]"
                }`}
              >
                {processing
                  ? "Processing Payment..."
                  : `Pay ${plan.totalAmount}`}
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<main className="min-h-screen w-full" />}>
      <CheckoutContent />
    </Suspense>
  );
}
