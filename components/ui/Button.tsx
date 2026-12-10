"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackConsultationClick, trackWhatsAppClick } from "@/lib/analytics";

type ButtonVariant = "primary" | "secondary" | "outline-dark" | "outline-light" | "ghost";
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
    "bg-[#2563eb] text-white hover:bg-[#1d4ed8] border border-transparent shadow-[0_8px_20px_rgba(37,99,235,0.28)] hover:shadow-[0_12px_26px_rgba(37,99,235,0.34)]",
  secondary:
    "bg-[#0b1221] text-white hover:bg-[#172554] border border-transparent shadow-[0_6px_18px_rgba(11,18,33,0.16)]",
  "outline-dark":
    "bg-white text-[#0b1221] border border-[#dce6f5] hover:border-[#2563eb] hover:text-[#2563eb]",
  "outline-light":
    "bg-white text-[#0b1221] border border-transparent hover:bg-[#eff6ff] shadow-sm",
  ghost:
    "bg-transparent text-[#0b1221] hover:text-[#2563eb] border border-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-5 py-2 text-xs sm:text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-sm sm:text-base",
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
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-200 ease-out hover:-translate-y-px active:translate-y-0 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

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
