"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const links = [
  ["/about", "About"],
  ["/#skills", "Skills"],
  ["/services", "Services"],
  ["/projects", "Projects"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hover, setHover] = useState(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
  const linkRefs = useRef([]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useLayoutEffect(() => {
    const el = linkRefs.current[hover ?? 0];
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: hover != null });
  }, [hover]);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        aria-label="Main navigation"
        className={`inline-flex max-w-full items-center gap-1 rounded-full border transition-all duration-300 sm:gap-2 ${
          scrolled
            ? "border-ink-200 bg-black/80 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            : "border-ink-200/80 bg-black/55 backdrop-blur-md"
        }`}
        style={{ height: scrolled ? 52 : 56, paddingLeft: 8, paddingRight: 8 }}
      >
        <a href="/" className="px-2 font-heading text-sm font-semibold tracking-tight text-ink-900 sm:text-base">
          buildwithagam
        </a>

        <span className="hidden h-6 w-px bg-ink-100 lg:block" />

        <div className="relative hidden items-center lg:flex" onMouseLeave={() => setHover(null)}>
          <span
            aria-hidden
            className="absolute top-1/2 h-8 -translate-y-1/2 rounded-full border border-azure-100 bg-azure-50 transition-all duration-300 ease-out"
            style={{
              left: pill.left,
              width: pill.width,
              opacity: pill.ready ? 1 : 0,
            }}
          />
          {links.map(([href, label], i) => (
            <a
              key={href}
              href={href}
              ref={(el) => {
                linkRefs.current[i] = el;
              }}
              onMouseEnter={() => setHover(i)}
              className={`relative z-10 rounded-full px-3.5 py-1.5 font-body text-sm transition-colors duration-200 ${
                hover === i ? "text-azure-700" : "text-ink-600 hover:text-ink-900"
              }`}
            >
              {label}
            </a>
          ))}
        </div>

        <span className="hidden h-6 w-px bg-ink-100 lg:block" />

        <a
          href="/contact"
          className="hidden rounded-full bg-azure-500 px-5 py-2 font-body text-sm font-medium text-white shadow-sm transition-all hover:bg-azure-600 lg:inline-flex"
        >
          Contact
        </a>

        <button
          className="rounded-full p-2 text-ink-700 transition-colors hover:bg-milk-100 hover:text-ink-900 lg:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {menuOpen ? (
        <div className="absolute top-[72px] right-3 left-3 flex animate-fade-up flex-col gap-1 rounded-3xl border border-ink-200 bg-milk-100/95 p-4 shadow-float backdrop-blur-xl sm:right-4 sm:left-4 lg:hidden">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="rounded-xl px-4 py-2.5 font-body text-sm text-ink-700 hover:bg-milk-100"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="/contact"
            className="mt-2 rounded-xl bg-azure-500 px-4 py-2.5 text-center font-body text-sm font-medium text-white"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
        </div>
      ) : null}
    </header>
  );
}
