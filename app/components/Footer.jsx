"use client";

const RESUME =
  "https://drive.google.com/file/d/1zC_cOOF1YzwwJQgd-NTtnMGX6O7qmgH_/view?usp=sharing";

const TICKER = [
  { t: "Websites", c: "#f97316" },
  { t: "SaaS", c: "#7b61ff" },
  { t: "AI consultation", c: "#2bbf5d" },
  { t: "Automation", c: "#ff6e54" },
  { t: "Voice AI", c: "#ecc800" },
  { t: "Remote, worldwide", c: "#f97316" },
];

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/projects", "Projects"],
  ["/contact", "Contact"],
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden border-t border-ink-100 bg-milk-50 text-ink-600">
      <div className="footer-border h-0.5 w-full" />

      <div className="relative overflow-hidden border-b border-ink-100 bg-milk-50 py-3.5">
        <div className="flex animate-marquee whitespace-nowrap" style={{ width: "max-content" }}>
          {[...TICKER, ...TICKER, ...TICKER, ...TICKER].map((item, i) => (
            <span key={i} className="flex items-center gap-3 px-6">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: item.c }} />
              <span className="font-heading text-xs tracking-[0.18em] text-ink-700 uppercase">{item.t}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-6 sm:px-6">
        <div className="flex flex-col gap-8 pb-10 sm:flex-row sm:justify-between">
          <div>
            <p className="font-heading text-base tracking-tight text-ink-900">buildwithagam</p>
            <p className="mt-2 max-w-xs font-body text-sm leading-relaxed text-ink-500">
              Sites, products, automation, and voice AI.
            </p>
            <div className="mt-4 flex gap-2">
              <Social href="https://x.com/Agam_io" label="X">
                X
              </Social>
              <Social href="https://www.linkedin.com/in/agamjeet-padda/" label="LinkedIn">
                in
              </Social>
              <Social href="https://github.com/Agamjeet" label="GitHub">
                gh
              </Social>
            </div>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 font-body text-sm" aria-label="Footer">
            {links.map(([href, label]) => (
              <a key={href} href={href} className="text-ink-500 hover:text-azure-600">
                {label}
              </a>
            ))}
            <a href={RESUME} target="_blank" rel="noopener noreferrer" className="text-ink-500 underline underline-offset-4 hover:text-azure-600">
              Resume
            </a>
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-6 border-t border-ink-100 pt-8 lg:flex-row lg:items-end">
          <p className="font-heading text-5xl leading-[0.9] tracking-tight text-ink-900 sm:text-7xl">
            buildwithagam<span className="text-azure-400">.</span>
          </p>
          <div className="flex items-center gap-3">
            <p className="font-body text-xs text-ink-400">Agamjeet Singh Padda</p>
            <button
              type="button"
              onClick={scrollTop}
              aria-label="Back to top"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-azure-500 text-white transition-all hover:-translate-y-0.5 hover:bg-azure-600"
            >
              ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Social({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-lg border border-ink-200 bg-milk-50 font-heading text-[11px] text-ink-700 transition-all hover:-translate-y-0.5 hover:border-azure-400 hover:bg-azure-500 hover:text-white"
    >
      {children}
    </a>
  );
}
