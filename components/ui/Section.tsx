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
  white: "bg-white text-[#0b1221]",
  subtle: "bg-[#f7f9fc] text-[#0b1221]",
  dark: "bg-[#0b1221] text-white",
  "dark-secondary": "bg-[#131c31] text-white",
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
      className={`${toneClasses[tone]} ${padded ? "py-16 sm:py-20 lg:py-24" : ""} ${className}`}
    >
      {children}
    </section>
  );
}
