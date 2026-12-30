"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { LegalScaleArtwork } from "@/components/landing/LegalScaleArtwork";

export type LegalMotif =
  | "scales"
  | "gavel"
  | "courthouse"
  | "tome"
  | "scroll"
  | "sword"
  | "ladyJustice"
  | "constitution"
  | "advocateBand"
  | "signetStamp"
  | "fountainPen"
  | "briefcase"
  | "hourglass"
  | "contract"
  | "witnessStand"
  | "clerkBell"
  | "causeList"
  | "strategyChess"
  | "legalNotice"
  | "deskLamp"
  | "torch"
  | "lectern"
  | "lantern"
  | "zenStones"
  | "owlWisdom"
  | "lawLibrary"
  | "chamberPhone"
  | "mobileBrief"
  | "billingLedger"
  | "laurelCrest"
  | "chamberDispatch";

interface MotifProps {
  isDark: boolean;
  side: "left" | "right";
  className?: string;
}

/**
 * Shared minimal intro reveal + calm ambient float for all pen-and-ink artworks.
 */
function InkArtworkFrame({
  side,
  className = "",
  children,
}: {
  side: "left" | "right";
  className?: string;
  children: ReactNode;
}) {
  const isRight = side === "right";
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, y: 14, scale: 0.96, filter: "blur(5px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{
        duration: 0.95,
        delay: isRight ? 0.28 : 0.14,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.div
        animate={{ y: [0, isRight ? 4 : -4, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function SvgCanvas({
  viewBox,
  side,
  children,
}: {
  viewBox: string;
  side: "left" | "right";
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto ${side === "right" ? "-scale-x-100" : ""}`}
    >
      {children}
    </svg>
  );
}

/** 1. Judge's Gavel & Sounding Block on Law Tome */
function GavelInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  const bg = isDark ? "#13222e" : "#dce7ee";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 340" side={side}>
        <circle cx="160" cy="170" r="126" stroke={ink} strokeWidth="0.9" strokeDasharray="4 5" opacity="0.26" />
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <path d="M58 248 L242 248 L254 268 L70 268 Z" strokeWidth="2" fill={ink} fillOpacity="0.06" />
          <path d="M58 248 L58 274 L70 292 L254 292 L254 268" strokeWidth="2" />
          <path d="M70 268 L70 292" strokeWidth="1.6" />
          <path d="M76 276 L248 276 M76 283 L248 283" strokeWidth="1" opacity="0.6" />
          <ellipse cx="155" cy="228" rx="54" ry="11" strokeWidth="2" fill={ink} fillOpacity="0.05" />
          <path d="M101 228 L101 242 C101 249, 209 249, 209 242 L209 228" strokeWidth="2" />
          <ellipse cx="155" cy="228" rx="40" ry="6.5" strokeWidth="1.1" opacity="0.65" />
        </g>
        <g transform="rotate(-28 165 150)" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <path d="M168 158 L272 158 C279 158, 282 162, 282 166 C282 170, 279 174, 272 174 L168 174" strokeWidth="2" fill={ink} fillOpacity="0.04" />
          <line x1="186" y1="158" x2="186" y2="174" strokeWidth="1.4" />
          <line x1="252" y1="158" x2="252" y2="174" strokeWidth="1.4" />
          <rect x="116" y="124" width="52" height="84" rx="6" strokeWidth="2.2" fill={bg} />
          <line x1="116" y1="138" x2="168" y2="138" strokeWidth="1.8" />
          <line x1="116" y1="194" x2="168" y2="194" strokeWidth="1.8" />
          <line x1="126" y1="148" x2="126" y2="184" strokeWidth="1" opacity="0.5" />
        </g>
        <path d="M52 302 L268 302" stroke={ink} strokeWidth="1.1" opacity="0.4" />
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 2. Classical Courthouse Facade & Columns */
function CourthouseInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  const bg = isDark ? "#13222e" : "#dce7ee";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 380" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <path d="M160 32 L160 52" strokeWidth="1.8" />
          <circle cx="160" cy="29" r="3" fill={ink} />
          <path d="M114 96 C116 62, 204 62, 206 96" strokeWidth="1.8" fill={ink} fillOpacity="0.04" />
          <polygon points="44,132 160,82 276,132" strokeWidth="2.2" fill={bg} />
          <polygon points="68,125 160,89 252,125" strokeWidth="1.2" opacity="0.75" />
          <circle cx="160" cy="112" r="8" strokeWidth="1.4" />
          <rect x="52" y="132" width="216" height="14" strokeWidth="1.8" fill={ink} fillOpacity="0.06" />
          {[74, 128, 192, 246].map((cx) => (
            <g key={cx}>
              <path d={`M${cx - 14} 146 L${cx + 14} 146 L${cx + 10} 156 L${cx - 10} 156 Z`} strokeWidth="1.5" fill={ink} fillOpacity="0.07" />
              <rect x={cx - 8} y={156} width={16} height={138} strokeWidth="1.7" />
              <line x1={cx - 3} y1={160} x2={cx - 3} y2={290} strokeWidth="0.9" opacity="0.6" />
              <line x1={cx + 3} y1={160} x2={cx + 3} y2={290} strokeWidth="0.9" opacity="0.6" />
              <rect x={cx - 13} y={294} width={26} height={8} strokeWidth="1.5" fill={ink} fillOpacity="0.07" />
            </g>
          ))}
          <path d="M144 302 L144 236 C144 224, 176 224, 176 236 L176 302" strokeWidth="1.6" fill={ink} fillOpacity="0.05" />
          <rect x="44" y="302" width="232" height="10" strokeWidth="1.8" />
          <rect x="34" y="312" width="252" height="10" strokeWidth="1.8" fill={ink} fillOpacity="0.04" />
          <rect x="24" y="322" width="272" height="12" strokeWidth="2" fill={ink} fillOpacity="0.06" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 3. Stacked Law Volumes & Feather Quill */
function TomeQuillInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 360" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <path d="M46 254 L234 254 L246 274 L58 274 Z" strokeWidth="2" fill={ink} fillOpacity="0.06" />
          <path d="M46 254 L46 286 L58 304 L246 304 L246 274" strokeWidth="2" />
          <path d="M58 274 L58 304" strokeWidth="1.5" />
          <path d="M64 218 L224 218 L234 234 L74 234 Z" strokeWidth="1.9" fill={ink} fillOpacity="0.04" />
          <path d="M64 218 L64 242 L74 254 L234 254 L234 234" strokeWidth="1.9" />
          <path d="M110 254 L110 318 L118 310 L126 318 L126 254" strokeWidth="1.5" fill={ink} fillOpacity="0.1" />
          <path d="M210 198 L244 198 L252 218 L202 218 Z" strokeWidth="1.9" fill={ink} fillOpacity="0.08" />
          <rect x="217" y="188" width="20" height="10" rx="2" strokeWidth="1.7" />
          <path d="M227 190 C230 140, 248 92, 276 54" strokeWidth="2" />
          <path d="M227 174 C210 148, 212 108, 236 80 C250 64, 266 56, 276 54 C272 78, 264 114, 244 146 C236 158, 231 168, 227 174 Z" strokeWidth="1.6" fill={ink} fillOpacity="0.05" />
          <line x1="36" y1="322" x2="274" y2="322" strokeWidth="1.1" opacity="0.4" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 4. Wax-Sealed Legal Writ / Parchment Scroll */
function ScrollSealInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  const bg = isDark ? "#13222e" : "#dce7ee";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 380" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <path d="M80 78 C66 78, 66 106, 80 106 L236 106 C250 106, 250 78, 236 78 Z" strokeWidth="2" fill={ink} fillOpacity="0.06" />
          <ellipse cx="80" cy="92" rx="9" ry="14" strokeWidth="1.8" />
          <path d="M84 106 C80 165, 88 218, 82 276 L230 276 C236 218, 228 165, 232 106" strokeWidth="2" fill={bg} />
          <path d="M78 276 C64 276, 64 306, 78 306 L234 306 C248 306, 248 276, 234 276 Z" strokeWidth="2" fill={ink} fillOpacity="0.06" />
          <ellipse cx="234" cy="291" rx="9" ry="15" strokeWidth="1.8" />
          <line x1="112" y1="132" x2="204" y2="132" strokeWidth="1.6" />
          <line x1="104" y1="154" x2="210" y2="154" strokeWidth="1.1" opacity="0.7" />
          <line x1="104" y1="172" x2="202" y2="172" strokeWidth="1.1" opacity="0.7" />
          <line x1="104" y1="190" x2="208" y2="190" strokeWidth="1.1" opacity="0.7" />
          <line x1="104" y1="208" x2="180" y2="208" strokeWidth="1.1" opacity="0.6" />
          <path d="M178 248 L172 288 L184 280 L194 290 L194 248" strokeWidth="1.5" fill={ink} fillOpacity="0.1" />
          <circle cx="186" cy="242" r="19" strokeWidth="2" fill={bg} />
          <circle cx="186" cy="242" r="13" strokeWidth="1.2" strokeDasharray="2.5 2.5" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 5. Upright Sword of Justice & Laurel Wreath */
function SwordJusticeInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  const bg = isDark ? "#13222e" : "#dce7ee";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 420" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <g opacity="0.65">
            <circle cx="160" cy="210" r="96" strokeWidth="1" strokeDasharray="3 5" opacity="0.4" />
          </g>
          <circle cx="160" cy="46" r="9" strokeWidth="2" fill={ink} fillOpacity="0.08" />
          <path d="M154 55 L152 104 L168 104 L166 55 Z" strokeWidth="1.8" />
          <path d="M112 104 C128 112, 192 112, 208 104 C214 101, 216 112, 206 116 C188 122, 132 122, 114 116 C104 112, 106 101, 112 104 Z" strokeWidth="2" fill={ink} fillOpacity="0.07" />
          <path d="M148 118 L148 332 L160 368 L172 332 L172 118" strokeWidth="2" fill={bg} />
          <line x1="160" y1="122" x2="160" y2="352" strokeWidth="1.4" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 6. Classical Ionic Law Pillar (distinct column & scroll volutes) */
function LadyJusticeInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 380" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Abacus Top Slab */}
          <rect x="86" y="64" width="148" height="14" rx="2" strokeWidth="2" fill={ink} fillOpacity="0.07" />
          {/* Ionic Volute Scrolls */}
          <circle cx="96" cy="94" r="18" strokeWidth="2" fill={ink} fillOpacity="0.04" />
          <circle cx="96" cy="94" r="7" strokeWidth="1.4" />
          <circle cx="224" cy="94" r="18" strokeWidth="2" fill={ink} fillOpacity="0.04" />
          <circle cx="224" cy="94" r="7" strokeWidth="1.4" />
          <path d="M114 82 L206 82 M114 106 L206 106" strokeWidth="1.8" />
          {/* Fluted Column Shaft */}
          <path d="M118 112 L114 294 L206 294 L202 112" strokeWidth="2" />
          <line x1="134" y1="116" x2="132" y2="290" strokeWidth="1" opacity="0.6" />
          <line x1="150" y1="116" x2="149" y2="290" strokeWidth="1" opacity="0.6" />
          <line x1="170" y1="116" x2="171" y2="290" strokeWidth="1" opacity="0.6" />
          <line x1="186" y1="116" x2="188" y2="290" strokeWidth="1" opacity="0.6" />
          {/* Stepped Plinth Base */}
          <rect x="98" y="294" width="124" height="14" rx="2" strokeWidth="2" fill={ink} fillOpacity="0.06" />
          <rect x="82" y="308" width="156" height="16" rx="2" strokeWidth="2" fill={ink} fillOpacity="0.08" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 7. Open Constitution / Bare Act Book */
function ConstitutionInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 320" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Open Left & Right Pages */}
          <path d="M40 94 C86 80, 134 86, 160 106 C186 86, 234 80, 280 94 L280 238 C234 224, 186 230, 160 250 C134 230, 86 224, 40 238 Z" strokeWidth="2.1" fill={ink} fillOpacity="0.04" />
          {/* Cover Edges */}
          <path d="M32 102 L40 94 M32 102 L32 248 C84 236, 130 242, 160 260 C190 242, 236 236, 288 248 L288 102 L280 94" strokeWidth="2" />
          {/* Spine */}
          <line x1="160" y1="106" x2="160" y2="250" strokeWidth="1.8" />
          {/* Left Page Article Lines */}
          <line x1="62" y1="120" x2="138" y2="120" strokeWidth="1.6" />
          <line x1="62" y1="138" x2="142" y2="142" strokeWidth="1" opacity="0.7" />
          <line x1="62" y1="154" x2="140" y2="158" strokeWidth="1" opacity="0.7" />
          <line x1="62" y1="170" x2="140" y2="174" strokeWidth="1" opacity="0.7" />
          <line x1="62" y1="186" x2="126" y2="189" strokeWidth="1" opacity="0.6" />
          {/* Right Page Article Lines & Seal */}
          <line x1="182" y1="120" x2="258" y2="120" strokeWidth="1.6" />
          <line x1="180" y1="138" x2="258" y2="135" strokeWidth="1" opacity="0.7" />
          <line x1="180" y1="154" x2="258" y2="151" strokeWidth="1" opacity="0.7" />
          <circle cx="222" cy="192" r="18" strokeWidth="1.6" />
          <circle cx="222" cy="192" r="11" strokeWidth="1" strokeDasharray="2 2" />
          {/* Bookmark */}
          <path d="M153 250 L153 288 L160 280 L167 288 L167 250" strokeWidth="1.5" fill={ink} fillOpacity="0.1" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 8. Advocate's Collar Band & Gown Crest */
function AdvocateBandInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 360" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Coat Lapels */}
          <path d="M64 114 L126 70 L160 154 L194 70 L256 114 L244 294 L76 294 Z" strokeWidth="2" fill={ink} fillOpacity="0.04" />
          <path d="M126 70 L102 146 L124 162 L112 204 L160 258" strokeWidth="1.7" />
          <path d="M194 70 L218 146 L196 162 L208 204 L160 258" strokeWidth="1.7" />
          {/* Iconic Advocate Collar & Two White Bands */}
          <path d="M132 76 C142 92, 178 92, 188 76" strokeWidth="2" />
          <path d="M154 92 L134 202 L154 210 L158 92 Z" strokeWidth="1.9" fill={isDark ? "#13222e" : "#dce7ee"} />
          <path d="M166 92 L186 202 L166 210 L162 92 Z" strokeWidth="1.9" fill={isDark ? "#13222e" : "#dce7ee"} />
          {/* Fine stitching lines on bands */}
          <line x1="146" y1="104" x2="138" y2="196" strokeWidth="0.9" opacity="0.55" />
          <line x1="174" y1="104" x2="182" y2="196" strokeWidth="0.9" opacity="0.55" />
          <line x1="60" y1="308" x2="260" y2="308" strokeWidth="1.1" opacity="0.4" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 9. Notary / Advocate Signet Stamp & Wax Impression */
function SignetStampInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 340" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Turned Stamp Handle */}
          <circle cx="160" cy="64" r="22" strokeWidth="2" fill={ink} fillOpacity="0.06" />
          <path d="M144 82 C136 112, 146 138, 142 162 L178 162 C174 138, 184 112, 176 82" strokeWidth="2" />
          <ellipse cx="160" cy="166" rx="44" ry="10" strokeWidth="2" fill={ink} fillOpacity="0.08" />
          <path d="M116 166 L116 184 C116 192, 204 192, 204 184 L204 166" strokeWidth="2" />
          {/* Wax Seal Impression Below */}
          <path d="M88 242 C82 224, 102 214, 118 218 C134 206, 186 206, 202 218 C218 214, 238 224, 232 242 C240 258, 224 274, 206 272 C188 286, 132 286, 114 272 C96 274, 80 258, 88 242 Z" strokeWidth="2" fill={ink} fillOpacity="0.06" />
          <circle cx="160" cy="244" r="26" strokeWidth="1.5" />
          <circle cx="160" cy="244" r="18" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M150 244 L170 244 M160 234 L160 254" strokeWidth="1.4" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 10. Ornate Fountain Pen Nib (standalone, no document rectangle) */
function FountainPenInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  const bg = isDark ? "#13222e" : "#dce7ee";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 360" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-24 160 180)">
            {/* Pen Barrel */}
            <path d="M138 42 L182 42 L176 206 L144 206 Z" strokeWidth="2.1" fill={ink} fillOpacity="0.05" />
            <line x1="142" y1="184" x2="178" y2="184" strokeWidth="1.8" />
            <line x1="143" y1="192" x2="177" y2="192" strokeWidth="1.2" />
            {/* Gold/Engraved Nib */}
            <path d="M144 206 C132 232, 134 258, 160 296 C186 258, 188 232, 176 206 Z" strokeWidth="2.1" fill={bg} />
            <line x1="160" y1="242" x2="160" y2="296" strokeWidth="1.4" />
            <circle cx="160" cy="240" r="4" fill={ink} />
            {/* Flourish Ink Trail */}
            <path d="M160 302 C142 318, 118 308, 96 322" strokeWidth="1.4" opacity="0.6" />
          </g>
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 11. Advocate's Leather Briefcase & Case Files */
function BriefcaseInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 320" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Handle */}
          <path d="M124 98 L124 78 C124 66, 196 66, 196 78 L196 98" strokeWidth="2.2" />
          <path d="M134 98 L134 82 C134 74, 186 74, 186 82 L186 98" strokeWidth="1.4" />
          {/* Main Case Body */}
          <rect x="46" y="98" width="228" height="156" rx="12" strokeWidth="2.2" fill={ink} fillOpacity="0.04" />
          {/* Top Flap */}
          <path d="M46 138 C46 154, 62 162, 78 162 L242 162 C258 162, 274 154, 274 138" strokeWidth="2" />
          {/* Leather Straps & Brass Clasps */}
          <rect x="92" y="98" width="16" height="92" strokeWidth="1.6" fill={ink} fillOpacity="0.07" />
          <rect x="212" y="98" width="16" height="92" strokeWidth="1.6" fill={ink} fillOpacity="0.07" />
          <rect x="89" y="152" width="22" height="18" rx="3" strokeWidth="1.8" fill={isDark ? "#13222e" : "#dce7ee"} />
          <rect x="209" y="152" width="22" height="18" rx="3" strokeWidth="1.8" fill={isDark ? "#13222e" : "#dce7ee"} />
          {/* Center Lock */}
          <rect x="148" y="148" width="24" height="22" rx="4" strokeWidth="1.8" fill={isDark ? "#13222e" : "#dce7ee"} />
          <circle cx="160" cy="159" r="3" fill={ink} />
          <line x1="40" y1="268" x2="280" y2="268" strokeWidth="1.1" opacity="0.4" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 12. Statutory Limitation Hourglass */
function HourglassInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 380" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <rect x="86" y="64" width="148" height="14" rx="4" strokeWidth="2" fill={ink} fillOpacity="0.08" />
          <rect x="86" y="302" width="148" height="14" rx="4" strokeWidth="2" fill={ink} fillOpacity="0.08" />
          {/* Pillars */}
          <line x1="102" y1="78" x2="102" y2="302" strokeWidth="1.8" />
          <line x1="218" y1="78" x2="218" y2="302" strokeWidth="1.8" />
          {/* Glass Bulbs */}
          <path d="M116 78 C116 142, 146 174, 155 190 C146 206, 116 238, 116 302" strokeWidth="2" />
          <path d="M204 78 C204 142, 174 174, 165 190 C174 206, 204 238, 204 302" strokeWidth="2" />
          {/* Sand */}
          <path d="M126 138 L194 138 C186 164, 168 178, 160 186 C152 178, 134 164, 126 138 Z" strokeWidth="1.2" fill={ink} fillOpacity="0.12" />
          <line x1="160" y1="192" x2="160" y2="272" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M122 302 C134 268, 186 268, 198 302 Z" strokeWidth="1.2" fill={ink} fillOpacity="0.15" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 13. Brass Balance Weights Set (for Pricing / Valuation) */
function ContractDeedInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 340" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Large Weight */}
          <circle cx="114" cy="112" r="9" strokeWidth="2" fill={ink} fillOpacity="0.08" />
          <path d="M90 132 L138 132 L146 250 L82 250 Z" strokeWidth="2.1" fill={ink} fillOpacity="0.06" />
          <ellipse cx="114" cy="132" rx="24" ry="6" strokeWidth="1.8" />
          <line x1="94" y1="194" x2="134" y2="194" strokeWidth="1.2" opacity="0.6" />
          {/* Medium Weight */}
          <circle cx="192" cy="154" r="7" strokeWidth="1.9" fill={ink} fillOpacity="0.08" />
          <path d="M174 170 L210 170 L216 250 L168 250 Z" strokeWidth="2" fill={ink} fillOpacity="0.05" />
          <ellipse cx="192" cy="170" rx="18" ry="5" strokeWidth="1.6" />
          {/* Small Weight */}
          <circle cx="246" cy="188" r="5" strokeWidth="1.7" fill={ink} fillOpacity="0.08" />
          <path d="M234 200 L258 200 L262 250 L230 250 Z" strokeWidth="1.8" fill={ink} fillOpacity="0.05" />
          {/* Base Tray */}
          <rect x="64" y="250" width="212" height="14" rx="4" strokeWidth="2" fill={ink} fillOpacity="0.07" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 14. Courtroom Witness Podium & Microphone */
function WitnessStandInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 360" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Gooseneck Mic */}
          <path d="M130 146 C126 106, 146 86, 174 88" strokeWidth="1.8" />
          <ellipse cx="182" cy="89" rx="10" ry="6" strokeWidth="1.8" fill={ink} fillOpacity="0.1" />
          {/* Podium Top */}
          <path d="M74 146 L246 146 L236 168 L84 168 Z" strokeWidth="2" fill={ink} fillOpacity="0.06" />
          {/* Wood Paneling */}
          <rect x="92" y="168" width="136" height="122" strokeWidth="2" />
          <rect x="108" y="184" width="44" height="90" strokeWidth="1.3" opacity="0.75" />
          <rect x="168" y="184" width="44" height="90" strokeWidth="1.3" opacity="0.75" />
          {/* Base Plinth */}
          <rect x="78" y="290" width="164" height="14" strokeWidth="2" fill={ink} fillOpacity="0.06" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 15. Courtroom Clerk Bell & Docket Ledger */
function ClerkBellInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 340" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Sound Waves */}
          <path d="M84 142 C72 156, 72 184, 84 198" strokeWidth="1.3" opacity="0.55" />
          <path d="M236 142 C248 156, 248 184, 236 198" strokeWidth="1.3" opacity="0.55" />
          {/* Bell Finial & Dome */}
          <circle cx="160" cy="88" r="8" strokeWidth="2" fill={ink} fillOpacity="0.1" />
          <path d="M160 96 L160 108" strokeWidth="2" />
          <path d="M104 206 C106 132, 130 108, 160 108 C190 108, 214 132, 216 206 Z" strokeWidth="2.1" fill={ink} fillOpacity="0.06" />
          {/* Bell Rim & Clapper */}
          <ellipse cx="160" cy="208" rx="64" ry="12" strokeWidth="2" />
          <circle cx="160" cy="216" r="7" strokeWidth="1.6" fill={ink} />
          {/* Desk Base */}
          <rect x="76" y="238" width="168" height="18" rx="4" strokeWidth="2" fill={ink} fillOpacity="0.05" />
          <line x1="58" y1="268" x2="262" y2="268" strokeWidth="1.1" opacity="0.4" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 16. Court Display Board / Cause List Stand */
function CauseListInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  const bg = isDark ? "#13222e" : "#dce7ee";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 380" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Board Frame */}
          <rect x="64" y="64" width="192" height="164" rx="8" strokeWidth="2.2" fill={bg} />
          <rect x="74" y="74" width="172" height="144" rx="4" strokeWidth="1.2" opacity="0.7" />
          {/* Header Bar */}
          <rect x="86" y="86" width="148" height="22" strokeWidth="1.5" fill={ink} fillOpacity="0.08" />
          {/* Cause List Rows */}
          {[126, 148, 170, 192].map((y, i) => (
            <g key={y}>
              <rect x="88" y={y} width="26" height="14" rx="2" strokeWidth="1.2" fill={i === 1 ? ink : "none"} fillOpacity={i === 1 ? 0.16 : 0} />
              <line x1="124" y1={y + 7} x2="232" y2={y + 7} strokeWidth="1.2" opacity="0.75" />
            </g>
          ))}
          {/* Stand Post & Base */}
          <line x1="160" y1="228" x2="160" y2="314" strokeWidth="2.4" />
          <path d="M112 314 L208 314 L218 326 L102 326 Z" strokeWidth="2" fill={ink} fillOpacity="0.07" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 17. Legal Strategy Chess Knight */
function StrategyChessInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 380" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="160" cy="180" r="118" strokeWidth="0.9" strokeDasharray="4 4" opacity="0.3" />
          {/* Knight Silhouette */}
          <path d="M114 274 C118 228, 134 196, 148 168 C130 166, 114 176, 102 184 C94 174, 98 156, 112 140 L128 106 L124 84 L144 96 C178 92, 208 118, 212 162 C216 204, 202 238, 206 274 Z" strokeWidth="2.2" fill={ink} fillOpacity="0.06" />
          {/* Mane Engraving Lines */}
          <path d="M168 104 C188 122, 196 146, 194 184 M160 116 C176 134, 182 158, 180 194" strokeWidth="1.2" opacity="0.6" />
          <circle cx="136" cy="130" r="3" fill={ink} />
          {/* Chess Base */}
          <rect x="98" y="274" width="124" height="14" rx="3" strokeWidth="2" fill={ink} fillOpacity="0.08" />
          <rect x="86" y="288" width="148" height="16" rx="4" strokeWidth="2" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 18. Dispatched Legal Notice Envelope & Wax Seal */
function LegalNoticeInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  const bg = isDark ? "#13222e" : "#dce7ee";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 320" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Motion Lines */}
          <line x1="26" y1="126" x2="54" y2="126" strokeWidth="1.4" opacity="0.5" />
          <line x1="18" y1="158" x2="54" y2="158" strokeWidth="1.4" opacity="0.5" />
          <line x1="30" y1="190" x2="54" y2="190" strokeWidth="1.4" opacity="0.5" />
          {/* Envelope */}
          <rect x="64" y="96" width="204" height="132" rx="8" strokeWidth="2.1" fill={bg} />
          <path d="M68 100 L166 172 L264 100" strokeWidth="2" />
          <path d="M68 224 L132 156 M264 224 L200 156" strokeWidth="1.4" opacity="0.65" />
          {/* Wax Seal */}
          <circle cx="166" cy="172" r="18" strokeWidth="2" fill={bg} />
          <circle cx="166" cy="172" r="11" strokeWidth="1.2" strokeDasharray="2.5 2.5" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 19. Advocate Banker's Desk Lamp */
function DeskLampInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 360" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Lamp Shade */}
          <path d="M98 124 C104 92, 198 92, 206 124 L218 148 L86 148 Z" strokeWidth="2.1" fill={ink} fillOpacity="0.08" />
          {/* Light Rays */}
          <line x1="108" y1="162" x2="94" y2="196" strokeWidth="1.1" strokeDasharray="3 4" opacity="0.55" />
          <line x1="146" y1="162" x2="146" y2="202" strokeWidth="1.1" strokeDasharray="3 4" opacity="0.55" />
          <line x1="184" y1="162" x2="198" y2="196" strokeWidth="1.1" strokeDasharray="3 4" opacity="0.55" />
          {/* Curved Neck */}
          <path d="M186 104 C218 104, 224 148, 204 282" strokeWidth="2.2" />
          <path d="M186 112 C210 112, 214 148, 196 282" strokeWidth="1.2" opacity="0.7" />
          {/* Weighted Base */}
          <ellipse cx="198" cy="286" rx="48" ry="10" strokeWidth="2" fill={ink} fillOpacity="0.07" />
          <path d="M150 286 L150 298 C150 306, 246 306, 246 298 L246 286" strokeWidth="2" />
          <line x1="68" y1="312" x2="262" y2="312" strokeWidth="1.1" opacity="0.4" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 20. Torch of Truth & Legal Pillar */
function TorchInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 400" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Flame */}
          <path d="M160 44 C182 72, 194 98, 180 122 C172 134, 148 134, 140 122 C126 98, 138 72, 160 44 Z" strokeWidth="2" fill={ink} fillOpacity="0.08" />
          <path d="M160 72 C170 88, 172 106, 160 118 C148 106, 150 88, 160 72 Z" strokeWidth="1.3" />
          {/* Torch Bowl */}
          <path d="M120 132 L200 132 L182 162 L138 162 Z" strokeWidth="2" fill={ink} fillOpacity="0.06" />
          <ellipse cx="160" cy="132" rx="40" ry="6" strokeWidth="1.6" />
          {/* Fluted Shaft */}
          <path d="M144 162 L150 324 L170 324 L176 162" strokeWidth="2" />
          <line x1="160" y1="164" x2="160" y2="322" strokeWidth="1.1" opacity="0.65" />
          <rect x="134" y="324" width="52" height="14" rx="3" strokeWidth="2" fill={ink} fillOpacity="0.07" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 21. Courtroom Lectern & Crest */
function LecternInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 380" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Slanted Reading Desk */}
          <path d="M74 108 L246 84 L254 108 L82 132 Z" strokeWidth="2" fill={ink} fillOpacity="0.06" />
          {/* Open Brief on Lectern */}
          <path d="M104 98 L160 90 L216 98" strokeWidth="1.5" />
          {/* Pedestal Body */}
          <path d="M106 128 L214 114 L204 294 L116 294 Z" strokeWidth="2" />
          <circle cx="160" cy="186" r="22" strokeWidth="1.6" fill={ink} fillOpacity="0.05" />
          <path d="M150 186 L170 186 M160 176 L160 196" strokeWidth="1.3" />
          {/* Base */}
          <rect x="92" y="294" width="136" height="14" rx="3" strokeWidth="2" fill={ink} fillOpacity="0.07" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 22. Glowing Paper Lantern (for Stress Buster) */
function LanternInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 380" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <line x1="160" y1="36" x2="160" y2="78" strokeWidth="1.6" />
          <rect x="132" y="78" width="56" height="12" rx="3" strokeWidth="2" fill={ink} fillOpacity="0.08" />
          <path d="M132 90 C84 128, 84 224, 132 262 L188 262 C236 224, 236 128, 188 90 Z" strokeWidth="2" fill={ink} fillOpacity="0.04" />
          <path d="M146 90 C118 134, 118 218, 146 262 M174 90 C202 134, 202 218, 174 262" strokeWidth="1.1" opacity="0.6" />
          <line x1="98" y1="148" x2="222" y2="148" strokeWidth="1.1" opacity="0.5" />
          <line x1="98" y1="204" x2="222" y2="204" strokeWidth="1.1" opacity="0.5" />
          <rect x="136" y="262" width="48" height="12" rx="3" strokeWidth="2" fill={ink} fillOpacity="0.08" />
          <line x1="160" y1="274" x2="160" y2="324" strokeWidth="1.4" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 23. Balanced Zen Stones (for Stress Buster) */
function ZenStonesInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 340" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="160" cy="248" rx="84" ry="26" strokeWidth="2.1" fill={ink} fillOpacity="0.06" />
          <ellipse cx="158" cy="202" rx="60" ry="21" strokeWidth="2" fill={ink} fillOpacity="0.05" />
          <ellipse cx="162" cy="164" rx="42" ry="17" strokeWidth="2" fill={ink} fillOpacity="0.06" />
          <ellipse cx="160" cy="132" rx="26" ry="13" strokeWidth="2" fill={ink} fillOpacity="0.08" />
          <line x1="56" y1="286" x2="264" y2="286" strokeWidth="1.1" opacity="0.4" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 24. Owl of Judicial Wisdom (for Testimonials) */
function OwlWisdomInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 360" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Perched Branch */}
          <path d="M56 286 C116 276, 204 276, 264 286" strokeWidth="2.2" />
          {/* Owl Body */}
          <path d="M114 148 C102 184, 108 244, 140 278 L180 278 C212 244, 218 184, 206 148 Z" strokeWidth="2.1" fill={ink} fillOpacity="0.05" />
          {/* Wings */}
          <path d="M114 156 C96 190, 98 234, 122 258 C126 226, 128 190, 124 158" strokeWidth="1.6" />
          <path d="M206 156 C224 190, 222 234, 198 258 C194 226, 192 190, 196 158" strokeWidth="1.6" />
          {/* Head & Ear Tufts */}
          <path d="M112 114 L126 96 L142 108 C154 104, 166 104, 178 108 L194 96 L208 114 C214 134, 204 152, 160 152 C116 152, 106 134, 112 114 Z" strokeWidth="2" fill={ink} fillOpacity="0.06" />
          {/* Wise Eyes & Beak */}
          <circle cx="140" cy="128" r="12" strokeWidth="1.7" />
          <circle cx="140" cy="128" r="4.5" fill={ink} />
          <circle cx="180" cy="128" r="12" strokeWidth="1.7" />
          <circle cx="180" cy="128" r="4.5" fill={ink} />
          <polygon points="155,134 165,134 160,145" fill={ink} />
          {/* Chest Feathers */}
          <path d="M142 178 C152 184, 168 184, 178 178 M136 202 C150 208, 170 208, 184 202 M142 226 C154 232, 166 232, 178 226" strokeWidth="1.1" opacity="0.6" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 25. Law Chambers Bookshelf (for Testimonials) */
function LawLibraryInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 360" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <rect x="64" y="64" width="192" height="224" rx="4" strokeWidth="2.1" fill={ink} fillOpacity="0.03" />
          <line x1="64" y1="168" x2="256" y2="168" strokeWidth="2.2" />
          {/* Top Shelf Law Reporters */}
          <rect x="78" y="84" width="22" height="84" strokeWidth="1.6" fill={ink} fillOpacity="0.06" />
          <rect x="100" y="92" width="20" height="76" strokeWidth="1.6" />
          <rect x="120" y="80" width="24" height="88" strokeWidth="1.6" fill={ink} fillOpacity="0.08" />
          <rect x="144" y="90" width="20" height="78" strokeWidth="1.6" />
          <rect x="164" y="84" width="22" height="84" strokeWidth="1.6" fill={ink} fillOpacity="0.05" />
          <path d="M192 92 L212 86 L232 168 L212 168 Z" strokeWidth="1.6" />
          {/* Bottom Shelf Law Reporters */}
          <rect x="78" y="186" width="24" height="102" strokeWidth="1.6" />
          <rect x="102" y="196" width="20" height="92" strokeWidth="1.6" fill={ink} fillOpacity="0.07" />
          <rect x="122" y="184" width="22" height="104" strokeWidth="1.6" />
          <rect x="144" y="192" width="24" height="96" strokeWidth="1.6" fill={ink} fillOpacity="0.05" />
          <rect x="168" y="186" width="22" height="102" strokeWidth="1.6" />
          <rect x="190" y="194" width="22" height="94" strokeWidth="1.6" fill={ink} fillOpacity="0.08" />
          <rect x="212" y="186" width="24" height="102" strokeWidth="1.6" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 26. Chamber Telephone & Acoustic Waves (CAAS) */
function ChamberPhoneInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  const bg = isDark ? "#13222e" : "#dce7ee";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 360" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <path d="M96 92 C128 66, 192 66, 224 92" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.55" />
          <path d="M114 108 C138 90, 182 90, 206 108" strokeWidth="1.3" opacity="0.7" />
          {/* Handset */}
          <path d="M62 152 C62 126, 258 126, 258 152 L250 170 C236 172, 224 166, 220 156 L100 156 C96 166, 84 172, 70 170 Z" strokeWidth="2.1" fill={bg} />
          {/* Cradle & Body */}
          <path d="M96 156 L96 184 M224 156 L224 184" strokeWidth="2" />
          <path d="M68 258 L84 188 L236 188 L252 258 Z" strokeWidth="2.1" fill={ink} fillOpacity="0.05" />
          <rect x="64" y="258" width="192" height="22" rx="4" strokeWidth="2.1" fill={bg} />
          {/* Rotary Dial */}
          <circle cx="160" cy="224" r="24" strokeWidth="1.8" />
          <circle cx="160" cy="224" r="10" strokeWidth="1.2" opacity="0.65" />
          {[0, 45, 90, 135, 180, 225, 270].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return <circle key={deg} cx={160 + Math.cos(rad) * 17} cy={224 + Math.sin(rad) * 17} r="2.1" fill={ink} />;
          })}
          {/* Coiled Cord */}
          <path d="M64 266 C44 266, 44 282, 58 286 C44 290, 44 304, 62 308" strokeWidth="1.6" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 27. Mobile Legal Brief & Dispatch (WhatsApp) */
function MobileBriefInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  const bg = isDark ? "#13222e" : "#dce7ee";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 360" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <rect x="86" y="46" width="148" height="268" rx="20" strokeWidth="2.2" fill={bg} />
          <rect x="98" y="68" width="124" height="220" rx="10" strokeWidth="1.3" opacity="0.7" />
          <line x1="142" y1="57" x2="178" y2="57" strokeWidth="1.8" />
          {/* Chat Bubbles */}
          <rect x="110" y="92" width="84" height="36" rx="10" strokeWidth="1.6" fill={ink} fillOpacity="0.06" />
          <line x1="120" y1="106" x2="180" y2="106" strokeWidth="1.2" opacity="0.7" />
          <line x1="120" y1="116" x2="162" y2="116" strokeWidth="1.2" opacity="0.55" />
          <rect x="126" y="144" width="84" height="40" rx="10" strokeWidth="1.6" fill={ink} fillOpacity="0.09" />
          <line x1="136" y1="158" x2="196" y2="158" strokeWidth="1.2" opacity="0.7" />
          <line x1="136" y1="168" x2="182" y2="168" strokeWidth="1.2" opacity="0.55" />
          {/* Attached Brief Card */}
          <rect x="110" y="200" width="100" height="58" rx="8" strokeWidth="1.5" />
          <path d="M126 218 L138 218 M126 228 L194 228 M126 238 L178 238" strokeWidth="1.2" opacity="0.65" />
          <circle cx="160" cy="300" r="5" strokeWidth="1.4" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 28. Advocate Fee Ledger & Quill (Pricing) */
function BillingLedgerInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  const bg = isDark ? "#13222e" : "#dce7ee";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 360" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <rect x="66" y="64" width="188" height="236" rx="10" strokeWidth="2.1" fill={bg} />
          <line x1="100" y1="64" x2="100" y2="300" strokeWidth="1.5" opacity="0.6" />
          <line x1="66" y1="106" x2="254" y2="106" strokeWidth="1.6" />
          <text x="150" y="92" fontSize="14" fontFamily="serif" fill={ink} stroke="none" opacity="0.8">LEDGER</text>
          {[134, 164, 194, 224, 254].map((y) => (
            <g key={y}>
              <line x1="114" y1={y} x2="200" y2={y} strokeWidth="1.3" opacity="0.65" />
              <line x1="212" y1={y} x2="238" y2={y} strokeWidth="1.5" opacity="0.8" />
            </g>
          ))}
          {/* Rupee / Seal Mark */}
          <circle cx="218" cy="272" r="14" strokeWidth="1.5" fill={ink} fillOpacity="0.06" />
          <path d="M212 266 H224 M212 271 H224 M214 266 C220 266, 220 274, 213 274 L222 281" strokeWidth="1.3" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 29. Advocate Laurel & Five-Star Crest (Testimonials) */
function LaurelCrestInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  const bg = isDark ? "#13222e" : "#dce7ee";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 360" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <path d="M160 286 C100 260, 74 200, 86 126" strokeWidth="1.9" />
          <path d="M160 286 C220 260, 246 200, 234 126" strokeWidth="1.9" />
          {[138, 166, 194, 222, 248].map((y, idx) => (
            <g key={y}>
              <ellipse cx={86 + idx * 8} cy={y} rx="12" ry="6" transform={`rotate(-32 ${86 + idx * 8} ${y})`} strokeWidth="1.4" fill={bg} />
              <ellipse cx={234 - idx * 8} cy={y} rx="12" ry="6" transform={`rotate(32 ${234 - idx * 8} ${y})`} strokeWidth="1.4" fill={bg} />
            </g>
          ))}
          <circle cx="160" cy="176" r="44" strokeWidth="1.9" fill={bg} />
          <polygon points="160,144 168,166 192,166 173,180 180,202 160,188 140,202 147,180 128,166 152,166" strokeWidth="1.6" fill={ink} fillOpacity="0.08" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

/** 30. Chamber Sealed Dispatch (Contact) */
function ChamberDispatchInk({ isDark, side, className }: MotifProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  const bg = isDark ? "#13222e" : "#dce7ee";
  return (
    <InkArtworkFrame side={side} className={className}>
      <SvgCanvas viewBox="0 0 320 360" side={side}>
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          <rect x="44" y="106" width="232" height="152" rx="10" strokeWidth="2.1" fill={bg} />
          <path d="M44 114 L160 198 L276 114" strokeWidth="1.9" />
          <path d="M44 250 L124 180 M276 250 L196 180" strokeWidth="1.5" opacity="0.65" />
          <circle cx="160" cy="198" r="20" strokeWidth="1.8" fill={bg} />
          <circle cx="160" cy="198" r="12" strokeWidth="1.2" opacity="0.7" />
        </g>
      </SvgCanvas>
    </InkArtworkFrame>
  );
}

export function LegalArtwork({
  motif,
  isDark,
  side,
  className = "",
}: {
  motif: LegalMotif;
  isDark: boolean;
  side: "left" | "right";
  className?: string;
}) {
  switch (motif) {
    case "scales":
      return <LegalScaleArtwork side={side} isDark={isDark} className={className} />;
    case "gavel":
      return <GavelInk side={side} isDark={isDark} className={className} />;
    case "courthouse":
      return <CourthouseInk side={side} isDark={isDark} className={className} />;
    case "tome":
      return <TomeQuillInk side={side} isDark={isDark} className={className} />;
    case "scroll":
      return <ScrollSealInk side={side} isDark={isDark} className={className} />;
    case "sword":
      return <SwordJusticeInk side={side} isDark={isDark} className={className} />;
    case "ladyJustice":
      return <LadyJusticeInk side={side} isDark={isDark} className={className} />;
    case "constitution":
      return <ConstitutionInk side={side} isDark={isDark} className={className} />;
    case "advocateBand":
      return <AdvocateBandInk side={side} isDark={isDark} className={className} />;
    case "signetStamp":
      return <SignetStampInk side={side} isDark={isDark} className={className} />;
    case "fountainPen":
      return <FountainPenInk side={side} isDark={isDark} className={className} />;
    case "briefcase":
      return <BriefcaseInk side={side} isDark={isDark} className={className} />;
    case "hourglass":
      return <HourglassInk side={side} isDark={isDark} className={className} />;
    case "contract":
      return <ContractDeedInk side={side} isDark={isDark} className={className} />;
    case "witnessStand":
      return <WitnessStandInk side={side} isDark={isDark} className={className} />;
    case "clerkBell":
      return <ClerkBellInk side={side} isDark={isDark} className={className} />;
    case "causeList":
      return <CauseListInk side={side} isDark={isDark} className={className} />;
    case "strategyChess":
      return <StrategyChessInk side={side} isDark={isDark} className={className} />;
    case "legalNotice":
      return <LegalNoticeInk side={side} isDark={isDark} className={className} />;
    case "deskLamp":
      return <DeskLampInk side={side} isDark={isDark} className={className} />;
    case "torch":
      return <TorchInk side={side} isDark={isDark} className={className} />;
    case "lectern":
      return <LecternInk side={side} isDark={isDark} className={className} />;
    case "lantern":
      return <LanternInk side={side} isDark={isDark} className={className} />;
    case "zenStones":
      return <ZenStonesInk side={side} isDark={isDark} className={className} />;
    case "owlWisdom":
      return <OwlWisdomInk side={side} isDark={isDark} className={className} />;
    case "lawLibrary":
      return <LawLibraryInk side={side} isDark={isDark} className={className} />;
    case "chamberPhone":
      return <ChamberPhoneInk side={side} isDark={isDark} className={className} />;
    case "mobileBrief":
      return <MobileBriefInk side={side} isDark={isDark} className={className} />;
    case "billingLedger":
      return <BillingLedgerInk side={side} isDark={isDark} className={className} />;
    case "laurelCrest":
      return <LaurelCrestInk side={side} isDark={isDark} className={className} />;
    case "chamberDispatch":
      return <ChamberDispatchInk side={side} isDark={isDark} className={className} />;
  }
}

interface PageLegalArtworksProps {
  isDark: boolean;
  leftMotif: LegalMotif;
  rightMotif: LegalMotif;
  /** Use "lg" on narrow centered pages (login/register), "xl" on wide content pages */
  breakpoint?: "lg" | "xl";
}

/**
 * Frames any page's left & right margins with unique pen-and-ink legal illustrations.
 */
export function PageLegalArtworks({
  isDark,
  leftMotif,
  rightMotif,
  breakpoint = "xl",
}: PageLegalArtworksProps) {
  const showClass = breakpoint === "lg" ? "hidden lg:block" : "hidden xl:block";

  return (
    <>
      <LegalArtwork
        motif={leftMotif}
        side="left"
        isDark={isDark}
        className={`${showClass} fixed left-3 xl:left-6 2xl:left-12 top-1/2 -translate-y-1/2 w-[140px] lg:w-[165px] xl:w-[185px] 2xl:w-[245px] z-0 opacity-80`}
      />
      <LegalArtwork
        motif={rightMotif}
        side="right"
        isDark={isDark}
        className={`${showClass} fixed right-3 xl:right-6 2xl:right-12 top-1/2 -translate-y-1/2 w-[140px] lg:w-[165px] xl:w-[185px] 2xl:w-[245px] z-0 opacity-80`}
      />
    </>
  );
}
