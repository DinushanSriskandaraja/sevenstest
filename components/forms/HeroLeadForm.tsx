"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { trackFormSubmission, trackWhatsAppClick } from "@/lib/analytics";
import { siteConfig } from "@/lib/site-config";

const quickServices = [
  { label: "Website", value: "Business Website" },
  { label: "Online store", value: "E-commerce Website" },
  { label: "Web app", value: "Web Application" },
  { label: "Custom software", value: "Custom Software" },
  { label: "Mobile app", value: "Mobile Application" },
] as const;

interface HeroFormState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  consent: boolean;
  website: string; // Honeypot
}

type FieldErrors = Partial<Record<"fullName" | "email" | "phone" | "consent", string>>;

const initialState: HeroFormState = {
  fullName: "",
  email: "",
  phone: "",
  service: "Business Website",
  description: "",
  consent: false,
  website: "",
};

function validate(form: HeroFormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.fullName.trim()) errors.fullName = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (form.phone.trim().length < 7)
    errors.phone = "Please enter a phone or WhatsApp number.";
  if (!form.consent) errors.consent = "Please accept the privacy policy.";
  return errors;
}

export function HeroLeadForm() {
  const [form, setForm] = useState<HeroFormState>(initialState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "hero" }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(
          data.error || "We could not send your request. Please try again."
        );
        return;
      }

      trackFormSubmission(form.service);
      setStatus("success");
      setForm(initialState);
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error. Please try again or message us on WhatsApp."
      );
    }
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#0b1221] placeholder:text-[#9aa5b5] transition-all duration-150 focus:outline-none focus:ring-4 ${
      hasError
        ? "border-red-300 focus:border-red-400 focus:ring-red-100"
        : "border-[#e5edf8] focus:border-[#2563eb] focus:ring-[#2563eb]/10"
    }`;

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-[1.75rem] border border-[#eceff4] bg-white p-8 shadow-[0_30px_80px_-30px_rgba(11,18,33,0.18)] sm:p-10"
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0b1221] text-white">
          <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
              clipRule="evenodd"
            />
          </svg>
        </span>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-[#0b1221]">
          Thanks, your request is in.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#5b6779]">
          {siteConfig.responseCommitment} If it&apos;s urgent, message us on
          WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("hero_form_success")}
            className="inline-flex min-h-11 items-center rounded-full bg-[#0b1221] px-5 text-sm font-medium text-white transition-all hover:-translate-y-px hover:bg-[#1a253d] active:translate-y-0 active:scale-[0.98]"
          >
            Message us on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex min-h-11 items-center rounded-full border border-[#e6e9ef] px-5 text-sm font-medium text-[#0b1221] transition-all hover:-translate-y-px hover:border-[#0b1221] active:translate-y-0 active:scale-[0.98]"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[1.75rem] border border-[#eceff4] bg-white p-7 shadow-[0_30px_80px_-30px_rgba(11,18,33,0.18)] sm:p-9">
      <p className="text-xs font-semibold text-[#2563eb]">
        Free estimate &middot; No obligation
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#0b1221] sm:text-2xl">
        Get a project estimate
      </h2>

      <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="hero-website-field">Website</label>
          <input
            id="hero-website-field"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </div>

        <fieldset>
          <legend className="text-xs font-medium text-[#5b6779]">
            What do you need?
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {quickServices.map((item) => {
              const active = form.service === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setForm({ ...form, service: item.value })}
                  className={`min-h-9 rounded-full px-3.5 text-xs font-medium transition-all duration-150 active:scale-[0.97] ${
                    active
                      ? "bg-[#0b1221] text-white"
                      : "border border-[#e6e9ef] text-[#5b6779] hover:border-[#0b1221] hover:text-[#0b1221]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {status === "error" && errorMessage ? (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
          >
            {errorMessage}
          </p>
        ) : null}

        <div>
          <label htmlFor="hero-fullName" className="mb-1.5 block text-xs font-medium text-[#5b6779]">
            Name
          </label>
          <input
            id="hero-fullName"
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "hero-fullName-error" : undefined}
            className={inputClass(Boolean(errors.fullName))}
          />
          {errors.fullName ? (
            <p id="hero-fullName-error" className="mt-1.5 text-xs text-red-600">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="hero-email" className="mb-1.5 block text-xs font-medium text-[#5b6779]">
              Email
            </label>
            <input
              id="hero-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "hero-email-error" : undefined}
              className={inputClass(Boolean(errors.email))}
            />
            {errors.email ? (
              <p id="hero-email-error" className="mt-1.5 text-xs text-red-600">
                {errors.email}
              </p>
            ) : null}
          </div>
          <div>
            <label htmlFor="hero-phone" className="mb-1.5 block text-xs font-medium text-[#5b6779]">
              Phone or WhatsApp
            </label>
            <input
              id="hero-phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "hero-phone-error" : undefined}
              className={inputClass(Boolean(errors.phone))}
            />
            {errors.phone ? (
              <p id="hero-phone-error" className="mt-1.5 text-xs text-red-600">
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="hero-description" className="mb-1.5 block text-xs font-medium text-[#5b6779]">
            Project details <span className="text-[#9aa5b5]">(optional)</span>
          </label>
          <textarea
            id="hero-description"
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={inputClass(false)}
          />
        </div>

        <div>
          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#7c899d]">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "hero-consent-error" : undefined}
              className="mt-0.5 h-4 w-4 rounded border-[#dce3ee] accent-[#0b1221]"
            />
            <span>
              I agree to the{" "}
              <Link href="/privacy-policy" className="font-medium text-[#0b1221] underline underline-offset-2">
                privacy policy
              </Link>
              .
            </span>
          </label>
          {errors.consent ? (
            <p id="hero-consent-error" className="mt-1.5 text-xs text-red-600">
              {errors.consent}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#2563eb] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.28)] transition-all duration-200 hover:-translate-y-px hover:bg-[#1d4ed8] active:translate-y-0 active:scale-[0.99] disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Get my free estimate"}
          {status === "submitting" ? null : <span aria-hidden="true">&rarr;</span>}
        </button>

        <p className="pt-1 text-xs leading-relaxed text-[#7c899d]">
          <span className="font-medium text-[#0b1221]">What happens next:</span>{" "}
          we read your request, reply within one business day, and book a
          short call to agree scope and price.
        </p>
      </form>
    </div>
  );
}
