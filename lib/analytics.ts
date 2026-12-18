"use client";

import { siteConfig } from "./site-config";

export type ConsentState = "granted" | "denied" | "unset";

const CONSENT_STORAGE_KEY = "sevens_cookie_consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function getStoredConsent(): ConsentState {
  if (typeof window === "undefined") return "unset";
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "granted" || val === "denied") return val;
    return "unset";
  } catch {
    return "unset";
  }
}

export function setStoredConsent(state: "granted" | "denied"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, state);
    window.dispatchEvent(new CustomEvent("sevens:consent-updated", { detail: state }));
  } catch {
    // Ignore storage errors in restricted environments
  }

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: state,
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
    });
  }
}

function pushToDataLayer(event: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

function trackEvent(eventName: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  pushToDataLayer(eventName, params);

  if (getStoredConsent() !== "granted") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", eventName, params);
  }
}

export function trackFormSubmission(service: string) {
  if (typeof window === "undefined") return;
  pushToDataLayer("generate_lead", {
    event_category: "enquiry",
    service_requested: service,
  });

  if (getStoredConsent() !== "granted") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", {
      event_category: "enquiry",
      service_requested: service,
    });

    if (
      siteConfig.analytics.googleAdsId &&
      siteConfig.analytics.googleAdsConversionLabel
    ) {
      window.gtag("event", "conversion", {
        send_to: `${siteConfig.analytics.googleAdsId}/${siteConfig.analytics.googleAdsConversionLabel}`,
      });
    }
  }

  if (typeof window.fbq === "function") {
    window.fbq("track", "Lead", { content_name: service });
  }
}

export function trackWhatsAppClick(source: string) {
  trackEvent("whatsapp_click", { source });
}

export function trackPhoneClick(source: string) {
  trackEvent("phone_click", { source });
}

export function trackConsultationClick(source: string) {
  trackEvent("consultation_cta_click", { source });
}

export function trackSocialClick(platform: string, source: string) {
  trackEvent("social_click", { platform, source });
}
