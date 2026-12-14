interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const alignClass = isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl";

  return (
    <div className={alignClass}>
      {eyebrow ? (
        <p
          className={`mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] ${dark ? "text-accent" : "text-body"
            }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-2xl font-bold tracking-[-0.025em] sm:text-3xl lg:text-[2.5rem] lg:leading-[1.12] ${dark ? "text-on-dark" : "text-ink"
          }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3 text-sm leading-relaxed sm:text-base ${dark ? "text-on-dark-muted" : "text-body"
            }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
