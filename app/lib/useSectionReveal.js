"use client";

import { useEffect } from "react";

export function useSectionReveal(sectionRef) {
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return undefined;

    const targets = [el.querySelector("[data-reveal-header]"), ...el.querySelectorAll("[data-reveal]")].filter(Boolean);
    if (!targets.length) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let played = false;

    const play = () => {
      if (played) return;
      played = true;
      targets.forEach((node, index) => {
        if (reduced) {
          node.classList.add("has-revealed");
          return;
        }
        node.style.animationDelay = `${Math.min(index * 60, 360)}ms`;
        node.classList.add("is-revealed");
        const done = () => {
          node.classList.remove("is-revealed");
          node.classList.add("has-revealed");
          node.style.removeProperty("animation-delay");
        };
        node.addEventListener("animationend", done, { once: true });
      });
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        play();
        io.disconnect();
      },
      { threshold: 0, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 24) play();

    return () => io.disconnect();
  }, [sectionRef]);
}
