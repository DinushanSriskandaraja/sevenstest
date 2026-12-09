"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { trackFormSubmission, trackWhatsAppClick } from "@/lib/analytics";
import { siteConfig } from "@/lib/site-config";

const quickServices = [
  { label: "Website", value: "Business Website" },
  { label: "E-commerce", value: "E-commerce Website" },
  { label: "Web App", value: "Web Application" },
  { label: "Custom Software", value: "Custom Software" },
  { label: "Mobile App", value: "Mobile Application" },
] as const;

const quickBudgets = [
  "Under LKR 150,000 / Under USD 500",
  "LKR 150,000 – 400,000 / USD 500 – 1,500",
  "LKR 400,000 – 1,000,000 / USD 1,500 – 3,500",
  "Above LKR 1,000,000 / Above USD 3,500",
  "Not sure yet — need guidance",
] as const;

interface HeroFormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  consent: boolean;
  website: string; // Honeypot
}

const initialState: HeroFormState = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  service: "Business Website",
  budget: "Not sure yet — need guidance",
  description: "",
  consent: false,
  website: "",
};

export function HeroLeadForm() {
  const [form, setForm] = useState<HeroFormState>(initialState);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          country: "Sri Lanka",
          timeline: "Flexible / Planning phase",
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(
          data.error ||
            "Please complete all required fields so we can prepare your estimate."
        );
        return;
      }

      trackFormSubmission(form.service);
      setStatus("success");
      setForm(initialState);
    } catch {
      setStatus("error");
      setErrorMessage(
        "A network error occurred. Please try again or chat with us on WhatsApp."
      );
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[#e3e9f3] bg-[#f7f9fc] px-3.5 py-2.5 text-sm text-[#0b1221] placeholder:text-[#7c899d] transition-all duration-150 focus:border-[#4361ee] focus:bg-white focus:ring-4 focus:ring-[#4361ee]/10 focus:outline-none";

  if (status === "success") {
    return (
      <div
        role="status"
        className="soft-card p-6 sm:p-8"
      >
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#eef2ff] text-[#4361ee]">
          <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <h2 className="mt-4 text-xl font-bold text-[#0b1221]">
          Consultation Request Received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#526075]">
          Thank you for reaching out. {siteConfig.responseCommitment}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="rounded-full bg-[#0b1221] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#1a253d]"
          >
            Submit Another Request
          </button>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("hero_form_success")}
            className="rounded-full border border-[#dce3ee] px-5 py-2.5 text-xs font-medium text-[#0b1221] hover:border-[#4361ee] hover:text-[#4361ee]"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#e3e9f3] bg-white p-6 shadow-[0_24px_60px_-15px_rgba(11,18,33,0.1)] ring-1 ring-[#0b1221]/[0.03] sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#4361ee] via-[#60a5fa] to-[#4361ee]"
      />
      <div className="flex items-start justify-between gap-4 border-b border-[#edf1f7] pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4361ee]">
            Free Consultation &amp; Estimate
          </p>
          <h2 className="mt-1 text-lg font-bold text-[#0b1221] sm:text-xl">
            Request a Project Proposal
          </h2>
        </div>
        <span className="shrink-0 rounded-full bg-[#eef2ff] px-3 py-1 text-[11px] font-medium text-[#4361ee]">
          1-Day Reply
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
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

        {/* Service Selector Pills */}
        <div>
          <span className="block text-xs font-medium text-[#526075]">
            What do you want to build?
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {quickServices.map((item) => {
              const active = form.service === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setForm({ ...form, service: item.value })}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-150 ${
                    active
                      ? "bg-[#4361ee] text-white shadow-2xs"
                      : "border border-[#e3e9f3] bg-[#f7f9fc] text-[#526075] hover:border-[#4361ee] hover:text-[#0b1221]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {status === "error" && errorMessage ? (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
          >
            {errorMessage}
          </div>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="hero-fullName" className="sr-only">
              Full Name
            </label>
            <input
              id="hero-fullName"
              type="text"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="Your Name *"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="hero-businessName" className="sr-only">
              Business Name
            </label>
            <input
              id="hero-businessName"
              type="text"
              required
              value={form.businessName}
              onChange={(e) =>
                setForm({ ...form, businessName: e.target.value })
              }
              placeholder="Company / Business *"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="hero-email" className="sr-only">
              Email Address
            </label>
            <input
              id="hero-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Work Email *"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="hero-phone" className="sr-only">
              Phone or WhatsApp Number
            </label>
            <input
              id="hero-phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Phone / WhatsApp *"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="hero-budget" className="sr-only">
            Estimated Budget
          </label>
          <select
            id="hero-budget"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className={inputClass}
          >
            {quickBudgets.map((b) => (
              <option key={b} value={b}>
                Budget: {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="hero-description" className="sr-only">
            Project Description
          </label>
          <textarea
            id="hero-description"
            rows={2}
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Briefly describe your project goals or timeline *"
            className={inputClass}
          />
        </div>

        <label className="flex items-start gap-2.5 text-[11px] leading-relaxed text-[#526075]">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            required
            className="mt-0.5 h-3.5 w-3.5 rounded border-[#dce3ee] accent-[#4361ee]"
          />
          <span>
            I agree to Sevens Solutions processing my enquiry in line with the{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-[#4361ee] underline"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-full bg-[#0b1221] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(11,18,33,0.14)] transition-all duration-200 hover:bg-[#1a253d] active:scale-[0.99] disabled:opacity-60"
        >
          {status === "submitting"
            ? "Sending Request..."
            : "Get Your Free Project Estimate →"}
        </button>
      </form>
    </div>
  );
}
