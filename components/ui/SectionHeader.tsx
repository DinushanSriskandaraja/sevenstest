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
  const alignClass =
    align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl";

  return (
    <div className={alignClass}>
      {eyebrow ? (
        <p className="mb-4 text-xs font-medium tracking-wide text-[#4361ee]">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-3xl font-semibold tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${
          dark ? "text-white" : "text-[#0b1221]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            dark ? "text-slate-300" : "text-[#5b6779]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
