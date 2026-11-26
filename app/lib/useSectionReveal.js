"use client";

import { useEffect } from "react";
import { FADE_UP, gsap, scrollTriggerSection } from "./gsap";

export function useSectionReveal(sectionRef) {
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      const header = el.querySelector("[data-reveal-header]");
      const items = el.querySelectorAll("[data-reveal]");
      if (header) {
        gsap.from(header, { ...FADE_UP, scrollTrigger: scrollTriggerSection(el) });
      }
      if (items.length) {
        gsap.from(items, {
          ...FADE_UP,
          stagger: 0.12,
          scrollTrigger: scrollTriggerSection(el),
        });
      }
    }, el);

    return () => ctx.revert();
  }, [sectionRef]);
}
