import type { ReactNode } from "react";

type SectionTone = "white" | "subtle" | "dark" | "dark-secondary";

interface SectionProps {
  children: ReactNode;
  tone?: SectionTone;
  id?: string;
  className?: string;
  padded?: boolean;
}

const toneClasses: Record<SectionTone, string> = {
  white: "bg-page text-ink",
  subtle: "bg-alt text-ink",
  dark: "bg-forest text-on-dark",
  "dark-secondary": "bg-ink text-on-dark",
};

export function Section({
  children,
  tone = "white",
  id,
  className = "",
  padded = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${toneClasses[tone]} ${padded ? "py-24 sm:py-28 lg:py-36" : ""} ${className}`}
    >
      {children}
    </section>
  );
}
