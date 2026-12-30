"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface PageSideImagesProps {
  isDark: boolean;
  leftSrc: string;
  leftAlt: string;
  rightSrc: string;
  rightAlt: string;
  /** Use "lg" on narrow centered pages (login/register), "xl" on wide content pages */
  breakpoint?: "lg" | "xl";
  /** Hide during the top LandingHero intro and reveal only once scrolled past it */
  onlyAfterIntro?: boolean;
}

function MaskedSidePhoto({
  src,
  alt,
  side,
  isDark,
  showClass,
}: {
  src: string;
  alt: string;
  side: "left" | "right";
  isDark: boolean;
  showClass: string;
}) {
  const isRight = side === "right";
  const horizontalFade = isRight
    ? "linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 54%, rgba(0,0,0,0.38) 82%, transparent 100%)"
    : "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 54%, rgba(0,0,0,0.38) 82%, transparent 100%)";
  const verticalFade =
    "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,1) 10%, rgba(0,0,0,1) 90%, transparent 100%)";

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.85,
        delay: isRight ? 0.2 : 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`${showClass} pointer-events-none select-none fixed ${
        isRight ? "right-0" : "left-0"
      } top-0 bottom-0 h-screen w-[32vw] lg:w-[34vw] xl:w-[36vw] max-w-[540px] z-0`}
    >
      <div
        style={{
          maskImage: `${horizontalFade}, ${verticalFade}`,
          WebkitMaskImage: `${horizontalFade}, ${verticalFade}`,
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
        className={`relative h-full w-full overflow-hidden ${
          isDark ? "opacity-70" : "opacity-85"
        }`}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover object-center contrast-[1.06] brightness-[0.96]"
          draggable={false}
        />
        {/* Cool Blue-Light Architectural Cast */}
        <div
          className={`pointer-events-none absolute inset-0 mix-blend-color ${
            isDark ? "bg-[#3b82f6]/60" : "bg-[#477894]/65"
          }`}
        />
        <div
          className={`pointer-events-none absolute inset-0 mix-blend-soft-light bg-gradient-to-b ${
            isDark
              ? "from-[#60a5fa]/40 via-[#2563eb]/30 to-[#0f172a]/45"
              : "from-[#93c5fd]/35 via-[#477894]/35 to-[#1e3a5f]/40"
          }`}
        />
      </div>
    </motion.div>
  );
}

/**
 * Blends page-relevant real-world photography seamlessly into the left & right edges of the page.
 */
export function PageSideImages({
  isDark,
  leftSrc,
  leftAlt,
  rightSrc,
  rightAlt,
  breakpoint = "xl",
  onlyAfterIntro = false,
}: PageSideImagesProps) {
  const showClass = breakpoint === "lg" ? "hidden lg:block" : "hidden xl:block";
  const [visible, setVisible] = useState(!onlyAfterIntro);

  useEffect(() => {
    if (!onlyAfterIntro) {
      setVisible(true);
      return;
    }
    const check = () => {
      setVisible(window.scrollY > window.innerHeight * 0.5);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [onlyAfterIntro]);

  if (!visible) return null;

  return (
    <>
      <MaskedSidePhoto
        src={leftSrc}
        alt={leftAlt}
        side="left"
        isDark={isDark}
        showClass={showClass}
      />
      <MaskedSidePhoto
        src={rightSrc}
        alt={rightAlt}
        side="right"
        isDark={isDark}
        showClass={showClass}
      />
    </>
  );
}
