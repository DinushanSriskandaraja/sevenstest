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
  const alignClass = align === "center" ? "mx-auto text-center max-w-2xl" : "max-w-xl";

  return (
    <div className={alignClass}>
      {eyebrow ? (
        <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4361ee]">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-2xl font-semibold tracking-[-0.02em] sm:text-3xl lg:text-[2.15rem] lg:leading-[1.18] ${
          dark ? "text-white" : "text-[#0b1221]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3.5 text-sm leading-relaxed sm:text-base ${
            dark ? "text-slate-300" : "text-[#526075]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
