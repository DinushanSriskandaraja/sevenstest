"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { trackFormSubmission } from "@/lib/analytics";

const serviceOptions = [
  "Business Website",
  "E-commerce Website",
  "Web Application",
  "Mobile Application",
  "Custom Software",
  "Automation / Integration",
  "Other",
] as const;

const budgetOptions = [
  "Under LKR 150,000 / Under USD 500",
  "LKR 150,000 – 400,000 / USD 500 – 1,500",
  "LKR 400,000 – 1,000,000 / USD 1,500 – 3,500",
  "Above LKR 1,000,000 / Above USD 3,500",
  "Not sure yet — need guidance",
] as const;

const timelineOptions = [
  "As soon as possible (2–4 weeks)",
  "1–2 months",
  "2–3 months",
  "Flexible / Planning phase",
] as const;

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  consent: boolean;
  website: string; // Honeypot field
}

const initialState: FormState = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  country: "Sri Lanka",
  service: "Business Website",
  budget: "",
  timeline: "",
  description: "",
  consent: false,
  website: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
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
          source: "contact_page_form",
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
          data.error ||
            "We could not confirm your enquiry. Please check your details and try again."
        );
        return;
      }

      trackFormSubmission(form.service);
      setStatus("success");
      setForm(initialState);
    } catch {
      setStatus("error");
      setErrorMessage(
        "A network error occurred. Please try again or reach us via WhatsApp or email."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-ink sm:p-8"
      >
        <h2 className="text-xl font-bold text-ink">
          Enquiry Received — Thank You
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-body sm:text-base">
          Your project details have been sent to our team. We review new
          enquiries and respond within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-forest"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-forest focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={status === "submitting"}
      className="space-y-5"
      noValidate
    >
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-field">Website</label>
        <input
          id="website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {status === "error" && errorMessage ? (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          {errorMessage}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-ink"
          >
            Full Name <span className="text-forest">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="businessName"
            className="block text-sm font-medium text-ink"
          >
            Business Name <span className="text-forest">*</span>
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            required
            value={form.businessName}
            onChange={(e) => setForm({ ...form, businessName: e.target.value })}
            placeholder="Company or organisation"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-ink"
          >
            Email Address <span className="text-forest">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-ink"
          >
            Contact Number <span className="text-forest">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+94 77 000 0000"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="country"
            className="block text-sm font-medium text-ink"
          >
            Country <span className="text-forest">*</span>
          </label>
          <input
            id="country"
            name="country"
            type="text"
            required
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            placeholder="Sri Lanka"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-sm font-medium text-ink"
          >
            Required Service <span className="text-forest">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={inputClass}
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="budget"
            className="block text-sm font-medium text-ink"
          >
            Estimated Budget <span className="text-forest">*</span>
          </label>
          <select
            id="budget"
            name="budget"
            required
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className={inputClass}
          >
            <option value="">Select estimated budget</option>
            {budgetOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="timeline"
            className="block text-sm font-medium text-ink"
          >
            Expected Project Timeline <span className="text-forest">*</span>
          </label>
          <select
            id="timeline"
            name="timeline"
            required
            value={form.timeline}
            onChange={(e) => setForm({ ...form, timeline: e.target.value })}
            className={inputClass}
          >
            <option value="">Select target timeline</option>
            {timelineOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-ink"
        >
          Project Description <span className="text-forest">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Briefly describe your business, what you want to build, and any key features or integrations."
          className={inputClass}
        />
      </div>

      <div className="rounded-md border border-line bg-page p-4">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-body sm:text-sm">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            required
            className="mt-1 h-4 w-4 rounded border-line accent-forest"
          />
          <span>
            I agree to Sevens Solutions collecting and processing the information
            submitted in this form solely to respond to my project enquiry, in
            accordance with the{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-forest underline"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white shadow-[0_6px_18px_rgba(11,18,33,0.14)] transition-all hover:bg-forest disabled:cursor-wait disabled:opacity-75 sm:w-auto sm:text-base"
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
            <span>Confirming Enquiry...</span>
          </>
        ) : (
          <span>Submit Project Enquiry →</span>
        )}
      </button>

      <p className="border-t border-line pt-4 text-xs leading-relaxed text-body">
        <strong className="font-semibold text-ink">
          What happens after you submit:
        </strong>{" "}
        We review your project details, respond within one business day, and
        arrange a discovery call to outline milestones, timeline, and pricing.
      </p>
    </form>
  );
}
