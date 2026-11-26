"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import BrandButton from "./BrandButton";
import SectionHeader from "./SectionHeader";
import { useSectionReveal } from "../lib/useSectionReveal";

const EMAIL = "paddaagamjeetsingh@gmail.com";

function EmailPopup({ onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="email-popup-title"
        className="w-full max-w-md rounded-3xl border border-ink-100 bg-milk-100 p-6 text-center shadow-float sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 id="email-popup-title" className="font-heading text-2xl text-ink-900">
          Email me
        </h3>
        <p className="mt-4 select-all font-body text-base font-semibold break-all text-azure-600 sm:text-lg">{EMAIL}</p>
        <div className="mt-6 flex justify-center">
          <BrandButton href={`mailto:${EMAIL}`}>Open mail app</BrandButton>
        </div>
        <div className="mt-4 flex items-center justify-center gap-4 font-body text-sm">
          <button type="button" onClick={copyEmail} className="font-semibold text-azure-600">
            {copied ? "Copied" : "Copy email"}
          </button>
          <button type="button" onClick={onClose} className="text-ink-500">
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function Contact() {
  const [emailOpen, setEmailOpen] = useState(false);
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="contact" className="relative scroll-mt-28 bg-milk-100 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div data-reveal-header>
        <SectionHeader
          sectionNum="05"
          eyebrow="Contact"
          heading="Let's connect."
          subtitle="Clients anywhere in the world. English. A short email is enough to start."
        />
        </div>
        <div className="mt-10 grid gap-4 sm:gap-6 md:grid-cols-2">
          <div data-reveal className="min-w-0 rounded-3xl border border-ink-100 bg-milk-100 p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-raised sm:p-8">
            <h3 className="font-heading text-xl text-ink-900">Email me</h3>
            <p className="mt-2 mb-6 font-body text-sm text-ink-500">Will respond asap</p>
            <BrandButton onClick={() => setEmailOpen(true)}>Send email</BrandButton>
          </div>
          <div data-reveal className="min-w-0 rounded-3xl border border-ink-100 bg-milk-100 p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-raised sm:p-8">
            <h3 className="font-heading text-xl text-ink-900">LinkedIn</h3>
            <p className="mt-2 mb-6 font-body text-sm text-ink-500">Let&apos;s network professionally</p>
            <BrandButton href="https://www.linkedin.com/in/agamjeet-padda/">Visit LinkedIn</BrandButton>
          </div>
        </div>
      </div>
      {emailOpen ? <EmailPopup onClose={() => setEmailOpen(false)} /> : null}
    </section>
  );
}
