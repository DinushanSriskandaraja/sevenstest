"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealDirection = "up" | "left" | "right";

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  direction?: RevealDirection;
  className?: string;
}

const hiddenClasses: Record<RevealDirection, string> = {
  up: "translate-y-4 opacity-0",
  left: "-translate-x-4 opacity-0",
  right: "translate-x-4 opacity-0",
};

export function Reveal({
  children,
  delayMs = 0,
  direction = "up",
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -28px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
        visible ? "translate-x-0 translate-y-0 opacity-100" : hiddenClasses[direction]
      } ${className}`}
    >
      {children}
    </div>
  );
}
