"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  getStoredConsent,
  setStoredConsent,
  type ConsentState,
} from "@/lib/analytics";

function subscribeConsent(callback: () => void) {
  window.addEventListener("sevens:consent-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("sevens:consent-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function getConsentSnapshot(): ConsentState {
  return getStoredConsent();
}

function getServerConsentSnapshot(): ConsentState {
  return "granted";
}

export function CookieConsent() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot
  );
  const [forceOpen, setForceOpen] = useState(false);

  useEffect(() => {
    const handleOpenPreferences = () => setForceOpen(true);
    window.addEventListener("sevens:open-cookie-consent", handleOpenPreferences);
    return () => {
      window.removeEventListener(
        "sevens:open-cookie-consent",
        handleOpenPreferences
      );
    };
  }, []);

  const visible = forceOpen || consent === "unset";
  if (!visible) return null;

  const handleChoice = (choice: "granted" | "denied") => {
    setStoredConsent(choice);
    setForceOpen(false);
  };

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-2xl border border-[#1e293b] bg-[#0b1221] p-4 text-white shadow-2xl sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-slate-200">
          <p className="font-semibold text-white">Your privacy preferences</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            We use essential cookies for core site operation and, with your
            permission, analytics cookies to improve our services. Read our{" "}
            <Link
              href="/cookie-policy"
              className="text-[#8ea4ff] underline hover:text-white"
            >
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy-policy"
              className="text-[#8ea4ff] underline hover:text-white"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleChoice("denied")}
            className="rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice("granted")}
            className="rounded-full bg-[#4361ee] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#3651d4]"
          >
            Accept Analytics
          </button>
        </div>
      </div>
    </aside>
  );
}
