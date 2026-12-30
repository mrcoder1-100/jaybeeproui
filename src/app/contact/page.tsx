"use client";

import { useEffect, useState } from "react";
import { CheckCircleIcon } from "@heroicons/react/24/outline";
import { applyTheme, getSavedIsDark } from "@/lib/theme";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { PageSideImages } from "@/components/shared/PageSideImages";

const PRACTICE_AREAS = [
  "Constitutional & Writ Litigation",
  "Commercial & Arbitration",
  "Civil & Property Disputes",
  "Criminal & Bail Practice",
  "Insolvency & NCLT",
  "Family & Matrimonial",
  "Corporate & Regulatory Advisory",
];

export default function ContactPage() {
  const [isDark, setIsDark] = useState(false);
  const [fullName, setFullName] = useState("");
  const [firm, setFirm] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [practiceArea, setPracticeArea] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const labelCls = `block text-[10px] font-semibold uppercase tracking-[0.16em] mb-1.5 ${
    isDark ? "text-[#7fb8db]" : "text-[#35637d]"
  }`;

  const sectionEyebrowCls = `text-[10px] font-semibold uppercase tracking-[0.16em] mb-1.5 ${
    isDark ? "text-[#7fb8db]" : "text-[#35637d]"
  }`;

  const inputCls = isDark
    ? "w-full rounded-xl border border-white/15 bg-[#13222e]/85 px-4 py-3 text-xs sm:text-sm text-[#edf3f7] placeholder:text-white/35 focus:border-[#7fb8db] outline-none transition-colors"
    : "w-full rounded-xl border border-white/75 bg-white/90 px-4 py-3 text-xs sm:text-sm text-[#12202b] placeholder:text-[#12202b]/40 focus:border-[#477894] outline-none transition-colors shadow-xs";

  return (
    <main
      className={`relative min-h-screen w-full overflow-x-hidden px-4 sm:px-6 py-6 sm:py-8 transition-colors duration-300 ${
        isDark ? "bg-transparent text-[#edf3f7]" : "bg-transparent text-[#12202b]"
      }`}
    >
      <PageSideImages
        isDark={isDark}
        leftSrc="/images/sides/chamber-desk.jpg"
        leftAlt="Chamber Consultation"
        rightSrc="/images/blog/corporate-trade.jpg"
        rightAlt="Partner Desk"
      />
      <div className="relative z-30 mx-auto max-w-6xl mb-12">
        <AppNavbar
          isDark={isDark}
          onToggleTheme={() => {
            const next = !isDark;
            setIsDark(next);
            applyTheme(next);
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl pb-16">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span
              className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                isDark ? "text-[#7fb8db]" : "text-[#35637d]"
              }`}
            >
              Get In Touch
            </span>
            <span
              className={`h-px w-10 ${
                isDark ? "bg-[#7fb8db]/45" : "bg-[#477894]/45"
              }`}
            />
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight">
            Request a Demo.
          </h1>
          <p
            className={`mt-3 text-sm sm:text-base max-w-xl leading-relaxed ${
              isDark ? "text-white/75" : "text-[#12202b]/75"
            }`}
          >
            Tell us about your practice and we&apos;ll walk you through the
            platform. No pitch decks. No pressure. Just the product working.
          </p>
        </div>

        {/* Two-Column Content: Our details + Request a Demo Form */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Our details */}
          <div className="md:col-span-5 space-y-6">
            <h2 className="font-editorial text-xl font-bold tracking-tight">
              Our details
            </h2>

            <div>
              <p className={sectionEyebrowCls}>Email</p>
              <a
                href="mailto:hello@advocatepro.in"
                className={`text-sm font-medium hover:underline ${
                  isDark ? "text-[#7fb8db]" : "text-[#2c5973]"
                }`}
              >
                hello@advocatepro.in
              </a>
            </div>

            <div>
              <p className={sectionEyebrowCls}>Office</p>
              <p className="text-sm leading-relaxed opacity-85">
                749, 7th Cross, 14th Main Road
                <br />
                Mico Layout, BTM Layout 2nd Stage
                <br />
                Bengaluru &ndash; 560076
                <br />
                Karnataka, India.
              </p>
            </div>

            <div>
              <p className={sectionEyebrowCls}>Support Hours</p>
              <p className="text-sm leading-relaxed opacity-85">
                Monday &ndash; Friday
                <br />
                10:00 AM &ndash; 6:00 PM IST
              </p>
            </div>

            <div>
              <p className={sectionEyebrowCls}>Response Time</p>
              <p className="text-sm leading-relaxed opacity-85">
                We respond to all demo requests within one business day.
              </p>
            </div>

            <div className="pt-5 border-t border-current/10">
              <p className={sectionEyebrowCls}>
                What Happens After You Write To Us
              </p>
              <p className="text-sm leading-relaxed opacity-85">
                We&apos;ll confirm your request within 48 hours and schedule a
                short session where we walk you through the platform live &mdash;
                no slides, just the product working on real Indian case
                scenarios.
              </p>
            </div>

            <div className="pt-5 border-t border-current/10">
              <p className={sectionEyebrowCls}>Connect With Us</p>
              <div className="mt-2.5 flex items-center gap-4">
                <a
                  href="https://www.linkedin.com/company/advocatepro/posts/?viewAsMember=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="opacity-75 hover:opacity-100 transition-opacity"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61589770690984#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="opacity-75 hover:opacity-100 transition-opacity"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/advocatepro.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="opacity-75 hover:opacity-100 transition-opacity"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Request a Demo Form */}
          <div className="md:col-span-7">
            <h2 className="font-editorial text-xl font-bold tracking-tight mb-6">
              Request a Demo
            </h2>

            {submitted ? (
              <div
                className={`rounded-2xl border p-8 text-center space-y-3 backdrop-blur-xl ${
                  isDark
                    ? "bg-[#13222e]/85 border-white/15"
                    : "bg-white/80 border-white/75"
                }`}
              >
                <CheckCircleIcon className="h-10 w-10 mx-auto text-[#477894] dark:text-[#7fb8db]" />
                <h3 className="text-lg font-semibold">
                  Demo Request Received
                </h3>
                <p className="text-xs sm:text-sm opacity-75 max-w-md mx-auto leading-relaxed">
                  Thank you, {fullName}. We&apos;ll confirm your live session at{" "}
                  <span className="font-medium">{email}</span> within one
                  business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFullName("");
                    setFirm("");
                    setEmail("");
                    setPhone("");
                    setPracticeArea("");
                    setNotes("");
                  }}
                  className={`mt-2 rounded-xl px-5 py-2 text-xs font-semibold text-white cursor-pointer ${
                    isDark ? "bg-[#5c92b3]" : "bg-[#477894]"
                  }`}
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className={labelCls}>
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Adv. Priya Sharma"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label htmlFor="contact-firm" className={labelCls}>
                    Firm / Organisation
                  </label>
                  <input
                    id="contact-firm"
                    type="text"
                    value={firm}
                    onChange={(e) => setFirm(e.target.value)}
                    placeholder="Sharma & Associates, Delhi HC"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelCls}>
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="priya@sharmaassociates.in"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className={labelCls}>
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label htmlFor="contact-practice" className={labelCls}>
                    Practice Area
                  </label>
                  <select
                    id="contact-practice"
                    value={practiceArea}
                    onChange={(e) => setPracticeArea(e.target.value)}
                    className={inputCls}
                  >
                    <option value="">Select your primary practice area</option>
                    {PRACTICE_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-notes" className={labelCls}>
                    Tell Us About Your Practice (Optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="How many matters do you handle? What's the biggest challenge today?"
                    className={inputCls}
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-colors cursor-pointer ${
                    isDark
                      ? "bg-[#5c92b3] hover:bg-[#4b7d9c]"
                      : "bg-[#12202b] hover:bg-[#1e3345]"
                  }`}
                >
                  Send Request &rarr;
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
