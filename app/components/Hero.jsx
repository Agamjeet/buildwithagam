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

function Pin({ color }) {
  return (
    <div className="absolute -top-3 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center">
      <div className="h-4 w-4 rounded-full shadow" style={{ background: color }} />
      <div className="h-2 w-[2px] rounded" style={{ background: color }} />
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
  const noteA = useRef(null);
  const noteB = useRef(null);
  const noteC = useRef(null);
  const noteD = useRef(null);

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
        { el: noteA.current, from: { opacity: 0, x: -50, y: 24 }, duration: 1.1, ease: "elastic.out(1, 0.62)", delay: 0.55 },
        { el: noteB.current, from: { opacity: 0, x: 50, y: 24 }, duration: 1.1, ease: "elastic.out(1, 0.62)", delay: 0.6 },
        { el: noteC.current, from: { opacity: 0, x: -50, y: 24 }, duration: 1.1, ease: "elastic.out(1, 0.62)", delay: 0.75 },
        { el: noteD.current, from: { opacity: 0, x: 50, y: 24 }, duration: 1.1, ease: "elastic.out(1, 0.62)", delay: 0.8 },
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

      if (reduced) return;

      [
        { el: noteA.current, speed: -12 },
        { el: noteB.current, speed: -8 },
        { el: noteC.current, speed: -6 },
        { el: noteD.current, speed: -5 },
      ].forEach(({ el, speed }) => {
        if (!el) return;
        gsap.to(el, {
          y: speed * 10,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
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
        className="inset-x-0 inset-y-[-20%] h-[140%] fill-ink-200/40 stroke-ink-200/60 [mask-image:radial-gradient(700px_circle_at_center,white,transparent)]"
      />

      <div ref={noteA} className="absolute top-[18%] left-[5%] z-10 hidden lg:block">
        <div className="sticky-shadow w-44 -rotate-[5deg] rounded-2xl bg-lemon-200 p-4">
          <Pin color="#ff6e54" />
          <p className="font-body text-[13px] leading-relaxed text-[#282828]">English. Remote. Time zones are fine.</p>
        </div>
      </div>
      <div ref={noteB} className="absolute top-[16%] right-[5%] z-10 hidden lg:block">
        <div className="sticky-shadow w-52 rotate-[4deg] rounded-2xl bg-[#ffd4b8] p-4">
          <Pin color="#2bbf5d" />
          <p className="font-heading text-[15px] text-[#282828]">Voice AI</p>
          <p className="mt-1 font-body text-[13px] text-[#3d3d3d]">A receptionist that picks up. Then books the call.</p>
        </div>
      </div>
      <div ref={noteC} className="absolute bottom-[12%] left-[4%] z-10 hidden lg:block">
        <div className="sticky-shadow w-52 -rotate-[3deg] rounded-2xl bg-malachite-100 p-4">
          <Pin color="#7b61ff" />
          <p className="mb-2 font-heading text-[15px] text-[#282828]">Hire me for</p>
          <ul className="space-y-1 font-body text-[12px] text-[#3d3d3d]">
            <li>Websites</li>
            <li>SaaS products</li>
            <li>Automation</li>
          </ul>
        </div>
      </div>
      <div ref={noteD} className="absolute right-[4%] bottom-[12%] z-10 hidden lg:block">
        <div className="sticky-shadow w-48 rotate-[5deg] rounded-2xl bg-amethyst-100 p-4">
          <Pin color="#ecc800" />
          <p className="font-heading text-[15px] text-[#282828]">IndicCore</p>
          <p className="mt-1 font-body text-[12px] text-[#3d3d3d]">YourStory VibeCode30 · 2026</p>
        </div>
      </div>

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
