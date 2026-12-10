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
          className={`mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563eb] ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span aria-hidden="true" className="h-[1px] w-6 bg-[#93c5fd]" />
          <span>{eyebrow}</span>
          {isCenter ? (
            <span aria-hidden="true" className="h-[1px] w-6 bg-[#93c5fd]" />
          ) : null}
        </p>
      ) : null}
      <h2
        className={`text-3xl font-bold tracking-[-0.025em] sm:text-4xl lg:leading-[1.15] ${
          dark ? "text-white" : "text-[#0b1221]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3.5 text-base leading-relaxed ${
            dark ? "text-slate-300" : "text-[#4b5870]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
