/**
 * CENTRAL CONTACT, DOMAIN & SOCIAL CONFIGURATION
 * ------------------------------------------------
 * Update this single file (or set the matching NEXT_PUBLIC_* environment
 * variables) before production launch. Every page, canonical URL, Open Graph
 * tag, sitemap, robots.txt, navbar, footer, and WhatsApp CTA reads from here.
 */

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sevenssolutions.com";

export const PRODUCTION_DOMAIN = rawSiteUrl.replace(/\/$/, "");

export const contactConfig = {
  companyName: "Sevens Solutions",
  country: "Sri Lanka",
  productionUrl: PRODUCTION_DOMAIN,

  // Replace with your real business email, phone, and WhatsApp number
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@sevenssolutions.com",
  phoneDisplay: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+94 77 000 0000",
  phoneHref: `tel:${(process.env.NEXT_PUBLIC_CONTACT_PHONE || "+94770000000").replace(/\s+/g, "")}`,
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94770000000",
  whatsappPrefill:
    "Hello Sevens Solutions, I would like to discuss a project.",
  get whatsappUrl() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappPrefill)}`;
  },

  responseCommitment:
    "We review new enquiries and respond within one business day.",

  // Replace with your real social profile URLs (set to "" to hide a link)
  social: {
    facebook:
      process.env.NEXT_PUBLIC_FACEBOOK_URL ||
      "https://www.facebook.com/sevenssolutions",
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ||
      "https://www.linkedin.com/company/sevens-solutions",
    youtube:
      process.env.NEXT_PUBLIC_YOUTUBE_URL ||
      "https://www.youtube.com",
    x:
      process.env.NEXT_PUBLIC_X_URL ||
      "https://x.com",
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "",
  },

  // Analytics & Search Console verification
  analytics: {
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
    googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "",
    googleAdsConversionLabel:
      process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
    googleSiteVerification:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "9jv4iJcB_NRjqOcwE6vRBlMotFfen1FK4zgExnVCT3g",
  },
} as const;
