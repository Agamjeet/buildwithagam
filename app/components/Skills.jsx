"use client";

import { useRef } from "react";
import SectionHeader from "./SectionHeader";
import { useSectionReveal } from "../lib/useSectionReveal";

const skills = [
  "Python",
  "Machine Learning",
  "Deep Learning",
  "Natural Language Processing",
  "Next.js",
  "Data Analysis",
  "SQL",
  "Cloud (AWS / Azure / GCP)",
];

export default function Skills() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="skills" className="relative scroll-mt-28 bg-milk-100 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div data-reveal-header>
          <SectionHeader sectionNum="02" eyebrow="Stack" heading="Skills" subtitle="What I actually use on client work." />
        </div>
        <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              data-reveal
              className="rounded-full border border-ink-200 bg-milk-50 px-4 py-2 font-body text-sm text-ink-700 shadow-sm transition-transform hover:-translate-y-0.5 sm:px-5 sm:py-2.5"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
