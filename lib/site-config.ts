export const siteConfig = {
  name: "Sevens Solutions",
  legalName: "Sevens Solutions",
  tagline: "We build digital solutions that move businesses forward.",
  description:
    "Sevens Solutions is a software development company in Sri Lanka building business websites, e-commerce platforms, custom web applications, mobile apps, and business management software.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sevenssolutions.com",
  locale: "en_LK",
  email: "hello@sevenssolutions.com",
  phone: "+94 77 000 0000",
  phoneHref: "tel:+94770000000",
  whatsappNumber: "94770000000",
  whatsappUrl:
    "https://wa.me/94770000000?text=Hello%20Sevens%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project.",
  country: "Sri Lanka",
  responseCommitment: "We review new enquiries and respond within one business day.",
  social: {
    linkedin: "https://www.linkedin.com",
    facebook: "https://www.facebook.com",
    github: "https://github.com",
  },
  analytics: {
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
    googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "",
    googleAdsConversionLabel:
      process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
    googleSiteVerification:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export const primaryNav: NavItem[] = [
  {
    label: "Services",
    href: "/website-development",
    children: [
      {
        label: "Website Development",
        href: "/website-development",
        description: "Corporate, service, and custom business websites.",
      },
      {
        label: "E-commerce Development",
        href: "/ecommerce-development",
        description: "Online stores, local payment gateways, and order workflows.",
      },
      {
        label: "Web Applications",
        href: "/web-application-development",
        description: "Portals, dashboards, and database-driven systems.",
      },
      {
        label: "Custom Software",
        href: "/custom-software-development",
        description: "Tailored business management and automation tools.",
      },
      {
        label: "Mobile Apps",
        href: "/mobile-app-development",
        description: "iOS, Android, and cross-platform mobile applications.",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        label: "All Industries",
        href: "/industries",
        description: "Overview of sectors we build digital systems for.",
      },
      {
        label: "Tourism & Hospitality",
        href: "/industries/tourism-hospitality",
        description: "Hotel websites, direct booking flows, and tour portals.",
      },
      {
        label: "Retail & E-commerce",
        href: "/industries/retail",
        description: "Retail storefronts, stock sync, and click-and-collect.",
      },
      {
        label: "Education Providers",
        href: "/industries/education",
        description: "Course catalogues, admissions portals, and LMS integrations.",
      },
      {
        label: "Professional Services",
        href: "/industries/professional-services",
        description: "Lead-focused sites for firms, clinics, and consultancies.",
      },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];
