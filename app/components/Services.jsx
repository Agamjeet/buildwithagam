"use client";

import { useRef } from "react";
import BrandButton from "./BrandButton";
import SectionHeader from "./SectionHeader";
import { useSectionReveal } from "../lib/useSectionReveal";

const services = [
  {
    title: "Web development",
    line: "A site for a clinic, studio, or company. Services, proof, and a way to book or enquire.",
    cta: "Build a website",
    tint: "bg-azure-50",
    num: "text-azure-500",
  },
  {
    title: "SaaS projects",
    line: "A product people can sign in to. Accounts, the real workflow, and a first version that ships.",
    cta: "Build a product",
    tint: "bg-amethyst-50",
    num: "text-amethyst-500",
  },
  {
    title: "AI / SaaS consultation",
    line: "What to build, what to skip, and which model and stack fit, before a quarter goes into the wrong thing.",
    cta: "Book a consult",
    tint: "bg-watermelon-50",
    num: "text-watermelon-500",
  },
  {
    title: "Automation",
    line: "Reminders, support replies, and documents on WhatsApp, Discord, Notion, and calendars.",
    cta: "Automate this",
    tint: "bg-malachite-50",
    num: "text-malachite-600",
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="services" className="scroll-mt-28 bg-milk-50 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div data-reveal-header>
        <SectionHeader
          sectionNum="03"
          eyebrow="Work"
          heading="Services"
          subtitle="Remote work for clients in any country. English throughout. This is what you can hire me for."
        />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.title} data-reveal className={`flex h-full flex-col rounded-3xl border border-ink-100 p-5 shadow-card transition-all hover:-translate-y-1 hover:shadow-raised sm:p-6 ${service.tint}`}>
              <span className={`font-heading text-sm ${service.num}`}>{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-heading text-xl text-ink-900 sm:text-2xl">{service.title}</h3>
              <p className="mt-3 flex-grow font-body text-sm leading-relaxed text-ink-600 sm:text-base">{service.line}</p>
              <div className="mt-6">
                <a href="/contact" className="font-body text-sm font-medium text-azure-600 underline decoration-azure-200 underline-offset-4 hover:text-azure-700">
                  {service.cta} →
                </a>
              </div>
            </article>
          ))}
        </div>

        <article data-reveal className="mt-6 overflow-hidden rounded-3xl border border-ink-100 bg-milk-100 shadow-card sm:mt-8">
          <div className="grid lg:grid-cols-2">
            <div className="relative flex min-h-56 flex-col justify-center bg-azure-50 p-6 sm:min-h-72 sm:p-8">
              <p className="mb-4 inline-flex w-fit rounded-full border border-azure-200 bg-milk-50 px-3 py-1 font-body text-sm font-medium text-azure-700">
                Voice AI
              </p>
              <h3 className="font-heading text-3xl leading-tight tracking-tight text-ink-900 sm:text-4xl">
                A receptionist that picks up.
                <span className="mt-1 block text-azure-400">Then books the call.</span>
              </h3>
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="mb-2 font-body text-[10px] font-medium tracking-widest text-azure-600 uppercase">For the front desk</p>
              <p className="font-body text-sm leading-relaxed text-ink-600 sm:text-base">
                Answers like a receptionist. The usual questions, the hours, the services. Then books, moves, or confirms the appointment, and hands the call to a person when it should. English, and Indian languages.
              </p>
              <ul className="mt-5 space-y-2 font-body text-sm text-ink-700">
                <li>Picks up, including after hours</li>
                <li>Books, reschedules, and confirms</li>
                <li>Knows when a human should take over</li>
              </ul>
              <p className="mt-5 font-body text-sm leading-relaxed text-ink-500">
                Same speech work as the multilingual voice app, and the same booking problem as the clinic reminder bot.
              </p>
              <div className="mt-6">
                <BrandButton href="/contact">Build a receptionist</BrandButton>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
