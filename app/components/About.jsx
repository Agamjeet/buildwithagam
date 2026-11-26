"use client";

import { useRef } from "react";
import Image from "next/image";
import SectionHeader from "./SectionHeader";
import { useSectionReveal } from "../lib/useSectionReveal";

export default function About() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="about" className="relative scroll-mt-28 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div data-reveal-header>
          <SectionHeader sectionNum="01" eyebrow="About" heading="I'm Agam." headingAccent="I run buildwithagam." />
        </div>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal className="space-y-5 font-body text-base leading-relaxed text-ink-600 sm:text-lg">
            <p>
              I&apos;m an AI engineer and freelance developer. I work remotely with clients worldwide — startups, clinics, and companies that need a site, a product, automation, or a voice receptionist that books calls.
            </p>
            <p>
              English is the working language. Time zones are fine. Email is enough to start. I focus on automating complex tasks and shipping the thing your team can actually use.
            </p>
          </div>
          <div data-reveal className="flex justify-center">
            <div className="overflow-hidden rounded-[2rem] border border-ink-100 bg-milk-100 p-2 shadow-card">
              <Image
                src="/me-4.jpeg"
                alt="Agam"
                width={320}
                height={320}
                className="h-56 w-56 rounded-[1.5rem] object-cover object-[center_20%] sm:h-72 sm:w-72"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
