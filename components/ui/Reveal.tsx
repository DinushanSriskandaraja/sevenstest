import type { ReactNode } from "react";

type RevealDirection = "up" | "left" | "right" | "scale";

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  direction?: RevealDirection;
  className?: string;
}

/**
 * Layout wrapper kept for API compatibility.
 * Content is rendered immediately: sections no longer fade in on scroll,
 * so the page reads calmly and nothing stays hidden. Motion lives in the
 * one-time hero entrance and in hover/press feedback instead.
 */
export function Reveal({ children, className = "" }: RevealProps) {
  return <div className={className}>{children}</div>;
}
