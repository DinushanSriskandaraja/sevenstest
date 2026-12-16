/**
 * APPROVED CLIENT TESTIMONIALS & LOGOS
 * -------------------------------------
 * Add verified client quotes and approved partner/client brand entries here.
 * Leave arrays empty until client sign-off is obtained so no unverified
 * reviews or logos are ever displayed.
 *
 * Example brand entry:
 *   { name: "Company Name" }
 *   { name: "Company Name", imageSrc: "/images/brands/company-logo.svg" }
 */

export interface ClientTestimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface ClientLogo {
  name: string;
  imageSrc?: string;
}

export const approvedTestimonials: ClientTestimonial[] = [];

export const approvedClientLogos: ClientLogo[] = [];

export const verifiedPlatforms = [
  "Next.js",
  "TypeScript",
  "PayHere",
  "Stripe",
  "Google Analytics 4",
] as const;
