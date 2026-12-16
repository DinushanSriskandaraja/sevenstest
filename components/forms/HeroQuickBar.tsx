"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { trackFormSubmission } from "@/lib/analytics";

const serviceOptions = [
  "Business Website",
  "E-commerce Website",
  "Web Application",
  "Custom Software",
  "Mobile Application",
] as const;

export function HeroQuickBar() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState("Business Website");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (!trimmedName || trimmedContact.length < 5) {
      setStatus("error");
      setError("Enter your name and email or WhatsApp number.");
      return;
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: trimmedName,
          email: isEmail ? trimmedContact : "",
          phone: isEmail ? "" : trimmedContact,
          service,
          description: isEmail
            ? "Hero quick estimate request"
            : `WhatsApp / Phone callback requested: ${trimmedContact}`,
          consent: true,
          website,
          source: "hero_quick_bar",
          pageUri: window.location.pathname,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        hubspotConfirmed?: boolean;
        error?: string;
      };
      if (!response.ok || !data.ok || !data.hubspotConfirmed) {
        setStatus("error");
        setError(data.error || "Could not confirm submission right now. Please try again.");
        return;
      }

      trackFormSubmission(service);
      setStatus("success");
      setName("");
      setContact("");
    } catch {
      setStatus("error");
      setError("Network error. Please try our contact page.");
    }
  }

  return (
    <div className="mt-10 rounded-2xl border border-white/12 bg-[#161619]/95 p-5 shadow-[0_18px_50px_-15px_rgba(0,0,0,0.65)] backdrop-blur-sm sm:p-6">
      {status === "success" ? (
        <div
          role="status"
          className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
        >
          <div>
            <p className="text-sm font-semibold text-white">
              Estimate request received — thank you.
            </p>
            <p className="mt-1 text-xs text-on-dark-muted">
              Our engineering team will review your request and reply within 1
              business day.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="shrink-0 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white"
          >
            Send another
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          aria-busy={status === "submitting"}
          noValidate
        >
          <div className="hidden" aria-hidden="true">
            <label htmlFor="hero-bar-website">Website</label>
            <input
              id="hero-bar-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5">
            <p className="text-xs font-semibold text-white sm:text-sm">
              Request a free project estimate
            </p>
            <span className="text-[11px] text-on-dark-subtle">
              Reply within 1 business day &middot; No obligation
            </span>
          </div>

          {status === "error" && error ? (
            <p
              role="alert"
              className="mb-3 rounded-lg border border-red-400/30 bg-red-500/15 px-3 py-2 text-xs text-red-200"
            >
              {error}
            </p>
          ) : null}

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <label htmlFor="hero-bar-name" className="sr-only">
                Your Name
              </label>
              <input
                id="hero-bar-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name *"
                className="h-11 w-full rounded-xl border border-white/15 bg-ink px-3.5 text-sm text-white placeholder:text-on-dark-subtle focus:border-forest focus:outline-none"
              />
            </div>

            <div className="lg:col-span-4">
              <label htmlFor="hero-bar-contact" className="sr-only">
                Email or WhatsApp Number
              </label>
              <input
                id="hero-bar-contact"
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Work Email or WhatsApp *"
                className="h-11 w-full rounded-xl border border-white/15 bg-ink px-3.5 text-sm text-white placeholder:text-on-dark-subtle focus:border-forest focus:outline-none"
              />
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="hero-bar-service" className="sr-only">
                Required Service
              </label>
              <select
                id="hero-bar-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="h-11 w-full rounded-xl border border-white/15 bg-ink px-3.5 text-sm text-white focus:border-forest focus:outline-none"
              >
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-forest px-4 text-sm font-semibold text-white transition-colors hover:bg-forest disabled:cursor-wait disabled:opacity-75"
              >
                {status === "submitting" ? (
                  <>
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-90"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      />
                    </svg>
                    <span>Confirming...</span>
                  </>
                ) : (
                  <>
                    <span>Get Estimate</span>
                    <span aria-hidden="true">&rarr;</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <p className="mt-3 text-[11px] text-on-dark-subtle">
            By submitting, you agree to our{" "}
            <Link href="/privacy-policy" className="text-neutral-200 underline">
              Privacy Policy
            </Link>
            . Prefer a detailed brief?{" "}
            <Link href="/contact" className="text-[#ff8b66] underline">
              Open full enquiry form
            </Link>
            .
          </p>
        </form>
      )}
    </div>
  );
}
