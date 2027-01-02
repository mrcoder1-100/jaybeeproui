"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  SupportedLanguage,
  tr,
  useAppLanguage,
} from "@/lib/transliteration";

const ORIGINAL_TEXT = new WeakMap<Text, string>();
const ORIGINAL_PLACEHOLDER = new WeakMap<
  HTMLInputElement | HTMLTextAreaElement,
  string
>();

function shouldSkipElement(el: Element | null): boolean {
  if (!el) return true;
  if (
    el.closest(
      "script, style, noscript, textarea, select, option, [data-no-transliterate='true'], .font-brand-serif"
    )
  ) {
    return true;
  }
  return false;
}

function applyTransliterationToTree(
  root: Node,
  lang: SupportedLanguage
): void {
  if (typeof document === "undefined") return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  let node = walker.nextNode() as Text | null;

  while (node) {
    const parent = node.parentElement;
    if (parent && !shouldSkipElement(parent)) {
      const currentVal = node.nodeValue ?? "";
      if (currentVal.trim().length > 0) {
        if (!ORIGINAL_TEXT.has(node) && /[A-Za-z]/.test(currentVal)) {
          ORIGINAL_TEXT.set(node, currentVal);
        }
        const orig = ORIGINAL_TEXT.get(node);
        if (orig !== undefined) {
          const nextVal = lang === "en" ? orig : tr(orig, lang);
          if (node.nodeValue !== nextVal) {
            node.nodeValue = nextVal;
          }
        }
      }
    }
    node = walker.nextNode() as Text | null;
  }

  if (root instanceof Element || root === document.body) {
    const container = root instanceof Element ? root : document.body;
    const fields = container.querySelectorAll<
      HTMLInputElement | HTMLTextAreaElement
    >("input[placeholder], textarea[placeholder]");
    fields.forEach((field) => {
      if (shouldSkipElement(field)) return;
      if (!ORIGINAL_PLACEHOLDER.has(field)) {
        ORIGINAL_PLACEHOLDER.set(field, field.placeholder);
      }
      const origPh = ORIGINAL_PLACEHOLDER.get(field) ?? field.placeholder;
      const nextPh = lang === "en" ? origPh : tr(origPh, lang);
      if (field.placeholder !== nextPh) {
        field.placeholder = nextPh;
      }
    });
  }
}

export function TransliterationObserver() {
  const lang = useAppLanguage();
  const pathname = usePathname();

  useEffect(() => {
    if (typeof document === "undefined" || !document.body) return;

    let applying = false;
    const run = () => {
      if (applying) return;
      applying = true;
      try {
        applyTransliterationToTree(document.body, lang);
      } finally {
        applying = false;
      }
    };

    run();
    const timer = setTimeout(run, 120);

    const observer = new MutationObserver(() => {
      if (!applying && lang !== "en") {
        run();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [lang, pathname]);

  return null;
}
