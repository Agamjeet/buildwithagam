"use client";

import { useEffect, useRef, useState } from "react";
import BrandButton from "./BrandButton";
import { GridPattern } from "./GridPattern";
import { gsap } from "../lib/gsap";

const ROLES = [
  "AI Developer & Data Scientist",
  "Full Stack Engineer",
  "Creative Artist",
  "Problem Solver",
  "Tech Enthusiast",
];

function HeroGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden>
      <div className="hero-bloom absolute top-[42%] left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-azure-500/20 blur-3xl sm:h-[34rem] sm:w-[34rem]" />
      <div className="absolute top-1/2 left-1/2 h-[min(92vw,34rem)] w-[min(92vw,34rem)] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 rounded-full border border-azure-500/20" />
        <div className="absolute inset-[12%] rounded-full border border-dashed border-ink-300/70" />
        <div className="absolute inset-[28%] rounded-full border border-azure-400/15" />
      </div>
    </div>
  );
}

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const currentRole = ROLES[currentRoleIndex];
    if (!isDeleting) {
      if (currentText.length < currentRole.length) {
        const timeout = setTimeout(() => {
          setCurrentText(currentRole.slice(0, currentText.length + 1));
        }, 100);
        return () => clearTimeout(timeout);
      }
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }
    if (currentText.length > 0) {
      const timeout = setTimeout(() => {
        setCurrentText(currentText.slice(0, -1));
      }, 50);
      return () => clearTimeout(timeout);
    }
    setIsDeleting(false);
    setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
    return undefined;
  }, [currentText, isDeleting, currentRoleIndex]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const intro = [
        { el: eyebrowRef.current, from: { opacity: 0, y: 14, scale: 0.94 }, duration: 0.5, ease: "back.out(1.6)", delay: 0.05 },
        { el: headRef.current, from: { opacity: 0, y: 22 }, duration: 0.7, ease: "power3.out", delay: 0.12 },
        { el: subRef.current, from: { opacity: 0, y: 18 }, duration: 0.55, ease: "power3.out", delay: 0.3 },
        { el: ctaRef.current, from: { opacity: 0, y: 14 }, duration: 0.45, ease: "power3.out", delay: 0.45 },
      ];

      intro.forEach(({ el, from, duration, ease, delay }) => {
        if (!el) return;
        if (reduced) {
          gsap.set(el, { opacity: 1, x: 0, y: 0, scale: 1 });
          return;
        }
        gsap.fromTo(el, from, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration,
          ease,
          delay,
          overwrite: true,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-milk-50 pt-24 pb-16 sm:pt-28"
      aria-label="Hero"
    >
      <GridPattern
        squares={[
          [4, 4],
          [5, 1],
          [8, 2],
          [5, 3],
          [10, 10],
          [12, 15],
          [15, 10],
          [7, 12],
        ]}
        className="inset-x-0 inset-y-[-20%] h-[140%] fill-azure-200/30 stroke-ink-200/70 [mask-image:radial-gradient(700px_circle_at_center,white,transparent)]"
      />

      <HeroGlow />

      <div className="relative z-20 mx-auto max-w-3xl px-4 text-center sm:px-6">
        <div ref={eyebrowRef} className="mb-6 inline-flex items-center gap-2 rounded-full border border-azure-200 bg-azure-50 px-3.5 py-1">
          <span className="font-body text-xs font-medium text-azure-700">Web · SaaS · AI · Voice</span>
        </div>
        <h1 ref={headRef} className="font-heading leading-[1.05] tracking-tight">
          <span className="block text-[2rem] text-ink-900 sm:text-5xl lg:text-6xl">Hi, I&apos;m Agamjeet Singh</span>
          <span className="mt-1 block min-h-[1.4em] text-2xl text-ink-400 sm:text-4xl lg:text-5xl">
            {currentText}
            <span className="text-azure-400">|</span>
          </span>
        </h1>
        <p ref={subRef} className="mx-auto mt-5 max-w-md font-body text-sm leading-relaxed text-ink-500 sm:text-base">
          I run buildwithagam. Sites, products, automation, and voice AI for clients worldwide.
        </p>
        <div ref={ctaRef} className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <BrandButton href="#contact">Get in touch</BrandButton>
          <a href="#services" className="font-body text-sm text-ink-500 underline decoration-ink-300 underline-offset-4 hover:text-ink-900">
            See what I build →
          </a>
        </div>
      </div>
    </section>
  );
}
