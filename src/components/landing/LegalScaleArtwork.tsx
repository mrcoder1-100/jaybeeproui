"use client";

import { motion } from "framer-motion";

interface LegalScaleArtworkProps {
  side: "left" | "right";
  isDark: boolean;
  className?: string;
}

/**
 * Detailed pen-and-ink / engraving style Scales of Justice illustration
 * used to frame the left and right margins of the Home hero section.
 */
export function LegalScaleArtwork({
  side,
  isDark,
  className = "",
}: LegalScaleArtworkProps) {
  const ink = isDark ? "#e8e6dc" : "#111210";
  const isRight = side === "right";

  return (
    <motion.div
      aria-hidden="true"
      initial={{
        opacity: 0,
        x: isRight ? 36 : -36,
        scale: 0.94,
        filter: "blur(6px)",
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 320 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-auto ${isRight ? "-scale-x-100" : ""}`}
      >
        {/* Subtle laurel / botanical framing behind pedestal */}
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round" opacity="0.55">
          {/* Left laurel branch */}
          <path
            d="M150 385 C115 370, 92 342, 86 305"
            strokeWidth="1.4"
          />
          <path d="M134 374 C122 365, 118 355, 126 350 C134 356, 136 365, 134 374 Z" strokeWidth="1.1" />
          <path d="M117 357 C103 351, 98 340, 106 334 C115 339, 118 348, 117 357 Z" strokeWidth="1.1" />
          <path d="M102 337 C89 332, 85 320, 93 314 C101 319, 104 328, 102 337 Z" strokeWidth="1.1" />
          <path d="M92 316 C81 311, 79 299, 87 294 C94 299, 95 308, 92 316 Z" strokeWidth="1.1" />

          {/* Right laurel branch */}
          <path
            d="M170 385 C205 370, 228 342, 234 305"
            strokeWidth="1.4"
          />
          <path d="M186 374 C198 365, 202 355, 194 350 C186 356, 184 365, 186 374 Z" strokeWidth="1.1" />
          <path d="M203 357 C217 351, 222 340, 214 334 C205 339, 202 348, 203 357 Z" strokeWidth="1.1" />
          <path d="M218 337 C231 332, 235 320, 227 314 C219 319, 216 328, 218 337 Z" strokeWidth="1.1" />
          <path d="M228 316 C239 311, 241 299, 233 294 C226 299, 225 308, 228 316 Z" strokeWidth="1.1" />
        </g>

        {/* Classical Stepped Pedestal Base */}
        <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
          {/* Bottom plinth */}
          <path
            d="M84 414 L236 414 L240 424 L80 424 Z"
            strokeWidth="2"
            fill={ink}
            fillOpacity="0.06"
          />
          {/* Engraving hatching on bottom plinth */}
          <path d="M92 414 L92 424 M102 414 L102 424 M112 414 L112 424 M208 414 L208 424 M218 414 L218 424 M228 414 L228 424" strokeWidth="0.9" opacity="0.55" />

          {/* Second tier */}
          <path
            d="M98 400 L222 400 L228 414 L92 414 Z"
            strokeWidth="1.8"
          />
          {/* Third sculpted tier */}
          <path
            d="M114 388 C114 382, 206 382, 206 388 L216 400 L104 400 Z"
            strokeWidth="1.8"
            fill={ink}
            fillOpacity="0.04"
          />
          {/* Pedestal collar */}
          <ellipse cx="160" cy="382" rx="34" ry="6" strokeWidth="1.6" />
          <path d="M132 376 C132 368, 188 368, 188 376" strokeWidth="1.5" />

          {/* Fluted Central Column */}
          <path d="M148 370 L151 118 L169 118 L172 370" strokeWidth="2" />
          {/* Column flutes (engraving lines) */}
          <path d="M154 368 L155.5 122" strokeWidth="1" opacity="0.7" />
          <path d="M160 368 L160 120" strokeWidth="1.1" opacity="0.85" />
          <path d="M166 368 L164.5 122" strokeWidth="1" opacity="0.7" />

          {/* Decorative Column Rings */}
          <ellipse cx="160" cy="295" rx="14" ry="4" strokeWidth="1.5" fill={ink} fillOpacity="0.08" />
          <ellipse cx="160" cy="205" rx="13" ry="3.8" strokeWidth="1.5" fill={ink} fillOpacity="0.08" />
          <ellipse cx="160" cy="122" rx="15" ry="4.5" strokeWidth="1.6" fill={ink} fillOpacity="0.1" />

          {/* Top Fulcrum & Finial */}
          <path
            d="M152 118 C146 104, 152 90, 160 84 C168 90, 174 104, 168 118"
            strokeWidth="1.8"
          />
          {/* Crown / Spire */}
          <path d="M160 84 L160 54" strokeWidth="2" />
          <circle cx="160" cy="48" r="5.5" strokeWidth="1.8" fill={ink} fillOpacity="0.12" />
          <path d="M160 42 L160 30" strokeWidth="1.6" />
          <circle cx="160" cy="28" r="2.2" fill={ink} />

          {/* Central Pivot Medallion */}
          <circle cx="160" cy="102" r="8" strokeWidth="1.8" fill={isDark ? "#13222e" : "#dce7ee"} />
          <circle cx="160" cy="102" r="3" strokeWidth="1.4" fill={ink} />
        </g>

        {/* Animated Balance Assembly (gentle, dignified equilibrium sway) */}
        <motion.g
          animate={{ rotate: [-1.4, 1.4, -1.4] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "160px", originY: "102px" }}
          stroke={ink}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Ornate Sculpted Balance Beam */}
          <path
            d="M52 108 C80 94, 122 96, 160 102 C198 96, 240 94, 268 108"
            strokeWidth="2.4"
          />
          <path
            d="M56 113 C84 100, 124 102, 160 107 C196 102, 236 100, 264 113"
            strokeWidth="1.3"
            opacity="0.75"
          />
          {/* Filigree scroll hooks at beam ends */}
          <path
            d="M52 108 C42 104, 38 114, 46 118 C52 121, 56 116, 54 112"
            strokeWidth="1.8"
          />
          <path
            d="M268 108 C278 104, 282 114, 274 118 C268 121, 264 116, 266 112"
            strokeWidth="1.8"
          />
          {/* Suspension Rings */}
          <circle cx="54" cy="122" r="4.5" strokeWidth="1.7" />
          <circle cx="266" cy="122" r="4.5" strokeWidth="1.7" />

          {/* Left Scale Chains & Pan */}
          <g>
            {/* Three suspension chains */}
            <line x1="54" y1="126.5" x2="20" y2="236" strokeWidth="1.3" />
            <line x1="54" y1="126.5" x2="54" y2="232" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.75" />
            <line x1="54" y1="126.5" x2="88" y2="236" strokeWidth="1.3" />
            {/* Chain attachment rings */}
            <circle cx="20" cy="236" r="2.2" fill={ink} />
            <circle cx="54" cy="232" r="2" fill={ink} />
            <circle cx="88" cy="236" r="2.2" fill={ink} />

            {/* Left Weighing Pan */}
            <ellipse cx="54" cy="237" rx="38" ry="6.5" strokeWidth="1.8" fill={ink} fillOpacity="0.05" />
            <path
              d="M16 237 C20 264, 88 264, 92 237"
              strokeWidth="2"
              fill={ink}
              fillOpacity="0.08"
            />
            {/* Pan engraving shading */}
            <path d="M26 245 C36 256, 72 256, 82 245" strokeWidth="1" opacity="0.65" />
            <path d="M35 251 C44 259, 64 259, 73 251" strokeWidth="0.9" opacity="0.5" />
            {/* Bottom finial */}
            <path d="M54 258 L54 265" strokeWidth="1.5" />
            <circle cx="54" cy="267" r="2" fill={ink} />
          </g>

          {/* Right Scale Chains & Pan */}
          <g>
            {/* Three suspension chains */}
            <line x1="266" y1="126.5" x2="232" y2="236" strokeWidth="1.3" />
            <line x1="266" y1="126.5" x2="266" y2="232" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.75" />
            <line x1="266" y1="126.5" x2="300" y2="236" strokeWidth="1.3" />
            {/* Chain attachment rings */}
            <circle cx="232" cy="236" r="2.2" fill={ink} />
            <circle cx="266" cy="232" r="2" fill={ink} />
            <circle cx="300" cy="236" r="2.2" fill={ink} />

            {/* Right Weighing Pan */}
            <ellipse cx="266" cy="237" rx="38" ry="6.5" strokeWidth="1.8" fill={ink} fillOpacity="0.05" />
            <path
              d="M228 237 C232 264, 300 264, 304 237"
              strokeWidth="2"
              fill={ink}
              fillOpacity="0.08"
            />
            {/* Pan engraving shading */}
            <path d="M238 245 C248 256, 284 256, 294 245" strokeWidth="1" opacity="0.65" />
            <path d="M247 251 C256 259, 276 259, 285 251" strokeWidth="0.9" opacity="0.5" />
            {/* Bottom finial */}
            <path d="M266 258 L266 265" strokeWidth="1.5" />
            <circle cx="266" cy="267" r="2" fill={ink} />
          </g>
        </motion.g>

        {/* Ground shadow / ink baseline */}
        <path
          d="M64 428 L256 428"
          stroke={ink}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M95 434 L225 434"
          stroke={ink}
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.25"
        />
      </svg>
    </motion.div>
  );
}
