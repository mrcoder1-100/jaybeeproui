"use client";

import { useEffect, useState } from "react";
import { DiscussSection } from "@/components/landing/DiscussSection";
import { applyTheme, getSavedIsDark } from "@/lib/theme";

export default function DiscussPage() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = getSavedIsDark();
    setIsDark(saved);
    applyTheme(saved);
  }, []);

  return <DiscussSection autoStart isDark={isDark} />;
}
