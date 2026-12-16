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
  website: string;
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
  if (!form.fullName.trim()) errors.fullName = "Please enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Please enter a valid email address";
  if (form.phone.trim().length < 7)
    errors.phone = "Please enter a phone or WhatsApp number";
  if (!form.consent) errors.consent = "Please accept the privacy policy";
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
        body: JSON.stringify({
          ...form,
          source: "hero_lead_form",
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
        setErrorMessage(
          data.error || "We could not confirm your request. Please try again."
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
    `w-full rounded-xl border bg-card px-3.5 py-2.5 text-sm text-ink placeholder:text-muted transition-colors duration-150 focus:outline-none focus:ring-2 ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
        : "border-transparent focus:border-accent focus:ring-accent/30"
    }`;

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-3xl border border-white/10 bg-forest p-6 text-on-dark shadow-xl sm:p-8"
      >
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-ink">
          <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
              clipRule="evenodd"
            />
          </svg>
        </span>
        <h2 className="mt-5 text-xl font-bold tracking-tight text-on-dark">
          Request received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">
          {siteConfig.responseCommitment} If it is urgent, message us on WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("hero_form_success")}
            className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-ink transition-colors hover:bg-accent-hover"
          >
            Message on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm font-medium text-on-dark transition-colors hover:border-white"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-forest p-6 text-on-dark shadow-xl sm:p-8">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
          Free estimate &amp; consultation
        </p>
        <h2 className="mt-1.5 text-xl font-bold tracking-tight text-on-dark sm:text-2xl">
          Get a project estimate
        </h2>
      </div>

      <form
        onSubmit={handleSubmit}
        aria-busy={status === "submitting"}
        className="mt-5 space-y-4"
        noValidate
      >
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
          <legend className="text-xs font-medium text-on-dark-muted">
            What do you need?
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {quickServices.map((item) => {
              const active = form.service === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setForm({ ...form, service: item.value })}
                  className={`min-h-8 rounded-full px-3.5 text-xs transition-colors duration-150 ${
                    active
                      ? "bg-accent font-semibold text-ink"
                      : "border border-white/20 bg-white/[0.04] font-medium text-on-dark-muted hover:border-white/40 hover:text-white"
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
            className="rounded-xl border border-red-300/40 bg-red-950/60 px-3.5 py-2.5 text-xs text-red-100"
          >
            {errorMessage}
          </p>
        ) : null}

        <div>
          <label htmlFor="hero-fullName" className="mb-1.5 block text-xs font-medium text-on-dark-muted">
            Name
          </label>
          <input
            id="hero-fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "hero-fullName-error" : undefined}
            className={inputClass(Boolean(errors.fullName))}
          />
          {errors.fullName ? (
            <p id="hero-fullName-error" className="mt-1 text-xs text-accent">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="hero-email" className="mb-1.5 block text-xs font-medium text-on-dark-muted">
              Email
            </label>
            <input
              id="hero-email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "hero-email-error" : undefined}
              className={inputClass(Boolean(errors.email))}
            />
            {errors.email ? (
              <p id="hero-email-error" className="mt-1 text-xs text-accent">
                {errors.email}
              </p>
            ) : null}
          </div>
          <div>
            <label htmlFor="hero-phone" className="mb-1.5 block text-xs font-medium text-on-dark-muted">
              Phone / WhatsApp
            </label>
            <input
              id="hero-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+94 7X XXX XXXX"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "hero-phone-error" : undefined}
              className={inputClass(Boolean(errors.phone))}
            />
            {errors.phone ? (
              <p id="hero-phone-error" className="mt-1 text-xs text-accent">
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="hero-description" className="mb-1.5 block text-xs font-medium text-on-dark-muted">
            Project brief <span className="text-on-dark-subtle">(optional)</span>
          </label>
          <textarea
            id="hero-description"
            rows={2}
            placeholder="Tell us about your goals or timeline..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={inputClass(false)}
          />
        </div>

        <div>
          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-on-dark-muted">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "hero-consent-error" : undefined}
              className="mt-0.5 h-4 w-4 rounded border-white/30 bg-card accent-accent"
            />
            <span>
              I agree to the{" "}
              <Link href="/privacy-policy" className="font-medium text-on-dark underline underline-offset-2">
                privacy policy
              </Link>
            </span>
          </label>
          {errors.consent ? (
            <p id="hero-consent-error" className="mt-1 text-xs text-accent">
              {errors.consent}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-ink transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.99] disabled:cursor-wait disabled:opacity-75"
        >
          {status === "submitting" ? (
            <>
              <svg
                aria-hidden="true"
                className="h-4 w-4 animate-spin text-ink"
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
              <span>Confirming request...</span>
            </>
          ) : (
            <>
              <span>Get my free estimate</span>
              <span aria-hidden="true">&rarr;</span>
            </>
          )}
        </button>

        <p className="pt-0.5 text-[11px] leading-relaxed text-on-dark-subtle">
          We review your request, reply within 1 business day, and schedule a
          short discovery call to confirm scope and pricing.
        </p>
      </form>
    </div>
  );
}
