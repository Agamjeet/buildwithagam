export default function SectionHeader({
  eyebrow,
  sectionNum,
  heading,
  headingAccent,
  subtitle,
  align = "left",
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : ""}>
      {(sectionNum || eyebrow) && (
        <div className={`mb-4 flex items-center gap-2 ${align === "center" ? "justify-center" : ""}`}>
          {sectionNum ? (
            <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-ink-200 bg-milk-100 font-body text-[10px] leading-none text-ink-500">
              {sectionNum}
            </span>
          ) : null}
          {eyebrow ? (
            <span className="font-body text-[10px] uppercase tracking-widest text-ink-400">{eyebrow}</span>
          ) : null}
        </div>
      )}
      <h2 className="font-heading text-3xl leading-tight text-ink-900 sm:text-4xl lg:text-5xl">
        {heading}
        {headingAccent ? (
          <>
            {" "}
            <span className="text-azure-400">{headingAccent}</span>
          </>
        ) : null}
      </h2>
      {subtitle ? (
        <p className={`mt-4 font-body text-sm leading-relaxed text-ink-500 sm:text-base ${align === "center" ? "mx-auto max-w-lg" : "max-w-lg"}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
