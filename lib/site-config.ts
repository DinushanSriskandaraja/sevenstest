import { contactConfig } from "@/config/contact";

export const siteConfig = {
  name: contactConfig.companyName,
  legalName: contactConfig.companyName,
  tagline: "We build digital solutions that move businesses forward.",
  description:
    "Sevens Solutions is a website development company in Sri Lanka building business websites, e-commerce platforms, custom web applications, mobile apps, and business management software.",
  url: contactConfig.productionUrl,
  locale: "en_LK",
  email: contactConfig.email,
  phone: contactConfig.phoneDisplay,
  phoneHref: contactConfig.phoneHref,
  whatsappNumber: contactConfig.whatsappNumber,
  whatsappUrl: contactConfig.whatsappUrl,
  country: contactConfig.country,
  responseCommitment: contactConfig.responseCommitment,
  social: contactConfig.social,
  analytics: contactConfig.analytics,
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
