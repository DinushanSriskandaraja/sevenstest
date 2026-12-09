export type ProjectCategory = "Client Project" | "Internal Demonstration";

export interface CaseStudy {
  slug: string;
  title: string;
  category: ProjectCategory;
  clientType: string;
  industry: string;
  serviceType: string;
  summary: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  technologies: string[];
  results: string[];
}

export const portfolioProjects: CaseStudy[] = [
  {
    slug: "lanka-boutique-stays-booking-portal",
    title: "Direct-Booking Hospitality Website & Enquiry Portal",
    category: "Internal Demonstration",
    clientType: "Hospitality & Boutique Villas (Reference Build)",
    industry: "Tourism & Hospitality",
    serviceType: "Website Development",
    summary:
      "A mobile-first hospitality website architecture designed to showcase rooms, destination guides, and direct booking enquiries without heavy OTA fees.",
    overview:
      "Built as a reference architecture for Sri Lankan boutique hotels and villas, this system pairs fast-loading room galleries with a structured booking enquiry workflow and direct WhatsApp handoff.",
    challenge:
      "Boutique properties often lose direct bookings because their websites load slowly on mobile, hide room rates, and rely on generic contact forms that omit travel dates.",
    solution:
      "We engineered a static-first Next.js architecture with responsive image optimisation, room comparison views, and a structured enquiry form capturing check-in dates, guest count, and room preferences.",
    features: [
      "Room & suite showcase with clear amenity breakdown",
      "Structured booking enquiry form with date validation",
      "Location and local experience guides",
      "Direct WhatsApp reservation link with pre-filled context",
      "Schema.org structured data and clean canonical URLs",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    results: [
      "Demonstrates sub-second static shell rendering for mobile travellers",
      "Eliminates missing booking details from initial guest enquiries",
      "Ready for Google Search Ads destination campaigns",
    ],
  },
  {
    slug: "ceylon-retail-commerce-platform",
    title: "Omnichannel Retail Storefront & Order Management System",
    category: "Internal Demonstration",
    clientType: "Multi-Category Retail Merchant (Reference Build)",
    industry: "Retail & E-commerce",
    serviceType: "E-commerce Development",
    summary:
      "An online store reference build featuring fast category filtering, variant stock tracking, district-based delivery calculation, and order dispatch workflows.",
    overview:
      "Designed for Sri Lankan retail businesses moving beyond social-media-only selling, this demonstration store unifies product discovery, checkout, and back-office order management.",
    challenge:
      "Retailers managing orders through chat messages face stock errors, slow manual invoicing, and abandoned purchases when buyers cannot see delivery fees upfront.",
    solution:
      "We built a structured product catalogue with SKU-level variant tracking, transparent district delivery calculation, and a clean admin order status pipeline.",
    features: [
      "Category, price, and attribute filtering",
      "Variant-level stock and SKU management",
      "District-based delivery fee calculator",
      "Supported payment gateway & bank transfer checkout flow",
      "Consent-aware GA4 e-commerce event tracking",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    results: [
      "Streamlines checkout into a single mobile-friendly flow",
      "Prevents overselling through server-side stock validation",
      "Provides clean order status visibility for fulfilment teams",
    ],
  },
  {
    slug: "operations-workflow-management-dashboard",
    title: "Multi-Branch Operations & Inventory Web Application",
    category: "Internal Demonstration",
    clientType: "Distribution & Service Business (Reference Build)",
    industry: "Operations & Logistics",
    serviceType: "Web Application Development",
    summary:
      "A role-based internal web application replacing manual spreadsheets with real-time job tracking, inventory movements, and management reporting.",
    overview:
      "This reference web application demonstrates how growing service and distribution teams can centralise quotations, job assignments, stock levels, and branch reporting in one browser-based tool.",
    challenge:
      "Teams operating across multiple branches frequently struggle with conflicting spreadsheet versions, delayed approvals, and limited visibility into daily stock and job status.",
    solution:
      "We designed a relational database model and role-based web dashboard where field staff, branch managers, and finance teams work from a single source of truth.",
    features: [
      "Role-based access control (Admin, Manager, Staff)",
      "Job & service ticket lifecycle tracking",
      "Multi-location stock transfer and reorder alerts",
      "Filterable operational dashboards with CSV export",
      "Audit trail for approvals and record updates",
    ],
    technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "TypeScript"],
    results: [
      "Replaces disconnected spreadsheets with real-time shared records",
      "Enforces server-side validation on all stock and billing entries",
      "Reduces time spent compiling weekly management summaries",
    ],
  },
  {
    slug: "corporate-advisory-web-platform",
    title: "Professional Services Website & Consultation Intake System",
    category: "Internal Demonstration",
    clientType: "Advisory & Consulting Firm (Reference Build)",
    industry: "Professional Services",
    serviceType: "Website Development",
    summary:
      "A search-optimised corporate website and insights publishing platform built to position specialist advisory services and qualify consultation leads.",
    overview:
      "Created as a blueprint for Sri Lankan and international professional service firms, this build pairs dedicated practice-area pages with an insights library and structured consultation intake.",
    challenge:
      "Many consultancy websites bundle all services onto one vague page, making it hard for prospective clients—and search engines—to understand their specific capabilities.",
    solution:
      "We structured individual landing pages per service intent, added an author-attributed insights section, and built a consultation form that captures scope and timeline upfront.",
    features: [
      "Dedicated practice-area landing pages for search intent",
      "Categorised Insights / Blog system with search",
      "Qualified consultation intake with privacy consent",
      "WCAG 2.2 AA accessible navigation and typography",
      "Organization, Service, and Article Schema.org markup",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    results: [
      "Clean URL and heading structure aligned with Google Search best practices",
      "Accessible, high-contrast reading experience across devices",
      "Conversion-tracked enquiry and WhatsApp touchpoints",
    ],
  },
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}
