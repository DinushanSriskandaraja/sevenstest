"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackConsultationClick, trackWhatsAppClick } from "@/lib/analytics";

type ButtonVariant =
  | "primary"
  | "amber"
  | "secondary"
  | "outline-orange"
  | "outline-dark"
  | "outline-light"
  | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  disabled?: boolean;
  external?: boolean;
  trackingSource?: string;
  trackingType?: "consultation" | "whatsapp";
  ariaLabel?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-on-dark hover:bg-forest border border-transparent shadow-xs",
  amber:
    "bg-accent text-on-accent hover:bg-accent-hover border border-transparent shadow-xs font-semibold",
  secondary:
    "bg-forest text-on-dark hover:bg-ink border border-transparent",
  "outline-orange":
    "bg-card text-forest border border-forest/25 hover:bg-pill/50 hover:border-forest",
  "outline-dark":
    "bg-card text-ink border border-ink/20 hover:border-ink hover:bg-white",
  "outline-light":
    "bg-white/5 text-on-dark border border-white/25 hover:border-white hover:bg-white/10",
  ghost:
    "bg-transparent text-body hover:text-ink border border-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-5 py-2 text-xs sm:text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-7 py-3 text-sm sm:text-base",
};

export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  external = false,
  trackingSource,
  trackingType,
  ariaLabel,
}: ButtonProps) {
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const handleTracking = () => {
    if (trackingType === "consultation" && trackingSource) {
      trackConsultationClick(trackingSource);
    } else if (trackingType === "whatsapp" && trackingSource) {
      trackWhatsAppClick(trackingSource);
    }
    onClick?.();
  };

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleTracking}
          aria-label={ariaLabel}
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        onClick={handleTracking}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={handleTracking}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
}
