"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { trackFormSubmission } from "@/lib/analytics";

const serviceOptions = [
  "Business Website",
  "E-commerce Website",
  "Web Application",
  "Custom Software",
  "Mobile Application",
] as const;

export function QuickLeadBanner({
  title = "Have a Project in Mind?",
  description = "Let's discuss your requirements and explore how we can help.",
}: {
  title?: string;
  description?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Business Website");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setError("Please enter your name and a valid email address.");
      return;
    }

    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: name,
          email,
          service,
          consent: true,
          website,
          source: "quick_lead_banner",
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
        setError(data.error || "Unable to confirm right now. Please try again.");
        return;
      }

      trackFormSubmission(service);
      setStatus("success");
      setName("");
      setEmail("");
    } catch {
      setStatus("error");
      setError("Network error. Please use our full contact page.");
    }
  }

  return (
    <section
      id="quick-enquiry"
      className="relative overflow-hidden bg-forest py-14 text-on-dark sm:py-16"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Let&apos;s Get Started
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-on-dark sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-on-dark-muted sm:text-base">
              {description}
            </p>
          </div>

          <div className="lg:col-span-7">
            {status === "success" ? (
              <div
                role="status"
                className="rounded-xl border border-white/20 bg-white/10 p-5 text-white backdrop-blur-xs"
              >
                <p className="text-base font-semibold">
                  Thank you — we received your enquiry.
                </p>
                <p className="mt-1 text-xs text-on-dark-muted">
                  Our team reviews new requests and replies within one business
                  day.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                aria-busy={status === "submitting"}
                className="space-y-3"
                noValidate
              >
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="banner-website">Website</label>
                  <input
                    id="banner-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                {status === "error" && error ? (
                  <p
                    role="alert"
                    className="rounded-lg bg-black/25 px-3 py-2 text-xs text-white"
                  >
                    {error}
                  </p>
                ) : null}

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="banner-name" className="sr-only">
                      Your Name
                    </label>
                    <input
                      id="banner-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className="h-11 w-full rounded-lg border border-white/20 bg-white px-4 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="banner-email" className="sr-only">
                      Your Email
                    </label>
                    <input
                      id="banner-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your Email"
                      className="h-11 w-full rounded-lg border border-white/20 bg-white px-4 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="banner-service" className="sr-only">
                      Select Service
                    </label>
                    <select
                      id="banner-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="h-11 w-full rounded-lg border border-white/20 bg-white px-4 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-white"
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-forest disabled:cursor-wait disabled:opacity-75"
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
                        <span>Send Message</span>
                        <span aria-hidden="true">&rarr;</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-orange-50/85">
                  By sending, you agree to our{" "}
                  <Link href="/privacy-policy" className="underline">
                    Privacy Policy
                  </Link>
                  . Need a detailed brief?{" "}
                  <Link href="/contact" className="font-medium underline">
                    Use the full enquiry form
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
