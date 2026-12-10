import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { homeServicesOverview } from "@/data/services";
import { portfolioProjects } from "@/data/portfolio";
import { approvedTestimonials, verifiedPlatforms } from "@/config/testimonials";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { HeroLeadForm } from "@/components/forms/HeroLeadForm";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = buildMetadata({
  title:
    "Website Development Company Sri Lanka | Web & Software Solutions — Sevens Solutions",
  description:
    "Sevens Solutions is a website development company and custom software development partner in Sri Lanka. We build business websites, e-commerce stores, web applications, and mobile apps.",
  path: "/",
  keywords: [
    "Website development company Sri Lanka",
    "Web development company Sri Lanka",
    "software development company Sri Lanka",
    "business website development",
    "custom software development Sri Lanka",
  ],
});

const iconProps = {
  "aria-hidden": true,
  className: "h-6 w-6",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 1.75,
} as const;

const serviceIcons: Record<string, ReactNode> = {
  "website-development": (
    <svg {...iconProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758" />
    </svg>
  ),
  "ecommerce-development": (
    <svg {...iconProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
  ),
  "web-application-development": (
    <svg {...iconProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  ),
  "mobile-app-development": (
    <svg {...iconProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
    </svg>
  ),
  "custom-software-development": (
    <svg {...iconProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  "automation-integrations": (
    <svg {...iconProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
};

const projectThumbnails: Record<string, string> = {
  "lanka-boutique-stays-booking-portal": "/images/work-tourism.jpg",
  "operations-workflow-management-dashboard": "/images/work-dashboard.jpg",
};

const whyChooseBullets = [
  "Solutions built around your business requirements",
  "SEO-ready, mobile-first & WCAG 2.2 AA accessible",
  "Direct collaboration with our engineering team",
];

const deliveryHighlights = [
  { label: "Reply Time", value: "1 Business Day" },
  { label: "Code Ownership", value: "100% Yours" },
  { label: "Accessibility", value: "WCAG 2.2 AA" },
  { label: "Delivery Model", value: "7-Step Process" },
];

function RetailMockup() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#eff6ff] to-[#dbeafe] p-5">
      <div className="w-full max-w-[240px] rounded-xl border border-slate-700/40 bg-[#0b1221] p-3.5 text-white shadow-lg transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[9px] text-slate-400">
          <span className="font-semibold tracking-wider text-white">CEYLON RETAIL</span>
          <span className="rounded-full bg-[#2563eb]/30 px-2 py-0.5 text-blue-200">
            Bag (2)
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {[
            { price: "LKR 6,500", tone: "from-[#2563eb]/60 to-slate-800" },
            { price: "LKR 4,200", tone: "from-slate-600 to-slate-800" },
          ].map((item) => (
            <div key={item.price} className="rounded-lg bg-white/[0.06] p-2">
              <div className={`h-9 rounded bg-gradient-to-br ${item.tone}`} />
              <div className="mt-1.5 h-1.5 w-11 rounded bg-white/80" />
              <span className="mt-1 block text-[8px] font-medium text-blue-200">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const featuredProjects = portfolioProjects.slice(0, 3);

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Website Development & Custom Software Services",
          description:
            "Business website development, e-commerce online stores, custom web applications, mobile apps, and business management software in Sri Lanka.",
          path: "/",
          serviceType: "Website development company Sri Lanka",
        })}
      />

      {/* Airy Cobalt-Blue Studio Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#f8fbff] to-[#eff6ff] pb-20 pt-14 sm:pb-24 sm:pt-18 lg:pb-28 lg:pt-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[30rem] w-[30rem] rounded-full bg-[#dbeafe]/70 blur-3xl"
        />

        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <div className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-[#eff6ff] px-3.5 py-1.5 text-xs font-semibold text-[#2563eb] ring-1 ring-[#dbeafe]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
                <span>Grow Your Business Online &middot; Sri Lanka</span>
              </div>

              <h1 className="animate-fade-up-delay-1 mt-6 text-4xl font-bold tracking-[-0.03em] text-[#0b1221] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                Website development for Sri Lankan businesses that want{" "}
                <span className="relative inline-block text-[#2563eb]">
                  more
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 140 12"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 w-full text-[#2563eb]"
                  >
                    <path
                      d="M2 8.5C38 3 96 2 138 7.5"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="animate-fade-up-delay-2 mt-6 max-w-lg text-base leading-relaxed text-[#4b5870] sm:text-lg">
                Modern, fast, and conversion-focused websites, online stores,
                and custom software that turn visitors into enquiries.
              </p>

              <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-4">
                <Button
                  href="#quick-estimate"
                  variant="primary"
                  size="lg"
                  trackingType="consultation"
                  trackingSource="home_hero"
                >
                  <span>Get Started Free</span>
                  <span aria-hidden="true">&rarr;</span>
                </Button>

                <Link
                  href="/portfolio"
                  className="group inline-flex min-h-11 items-center gap-2.5 text-sm font-semibold text-[#0b1221] transition-colors hover:text-[#2563eb]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563eb] text-[10px] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                    &#9654;
                  </span>
                  <span>Explore Our Work</span>
                </Link>
              </div>

              <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#e5edf8] pt-6 text-xs text-[#4b5870]">
                <span className="font-semibold text-[#0b1221]">
                  Replies within 1 business day
                </span>
                <span aria-hidden="true" className="text-[#cbd5e1]">&bull;</span>
                <span>Colombo-based &middot; Local &amp; International</span>
                <span aria-hidden="true" className="text-[#cbd5e1]">&bull;</span>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#2563eb] hover:underline"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Laptop + Responsive Studio Visual */}
            <div className="animate-fade-up-delay-2 lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-[1.75rem] border border-[#dce6f5] bg-white shadow-[0_24px_60px_-15px_rgba(37,99,235,0.16)]">
                  <Image
                    src="/images/hero-laptop.jpg"
                    alt="Sevens Solutions studio laptop displaying modern web product interface"
                    width={1200}
                    height={800}
                    priority
                    className="h-auto w-full object-cover"
                  />
                </div>

                {/* Floating Verified Commitment Card */}
                <div className="absolute -top-4 right-4 hidden rounded-2xl border border-[#dce6f5] bg-white/95 px-4 py-3 shadow-[0_14px_30px_rgba(11,18,33,0.1)] backdrop-blur-sm sm:block">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2563eb]">
                    Built for Speed
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#0b1221]">
                    SEO &amp; Mobile-First
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Centered "Our Solutions" 3x2 Soft White Card Grid */}
      <Section tone="white" id="services">
        <Container>
          <SectionHeader
            align="center"
            eyebrow="Our Solutions"
            title="Everything you need to grow online."
            description="Practical websites, online stores, and custom business software built for reliability."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeServicesOverview.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="soft-card soft-card-hover group flex h-full flex-col p-7"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eff6ff] text-[#2563eb] transition-colors duration-200 group-hover:bg-[#2563eb] group-hover:text-white">
                  {serviceIcons[service.slug]}
                </div>
                <h3 className="mt-5 text-base font-bold text-[#0b1221] transition-colors group-hover:text-[#2563eb]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5870]">
                  {service.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Split "Why Choose Us" Section */}
      <Section tone="subtle" id="why-us">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Why Choose Us"
                title="Ideas we've turned into reliable digital products."
                description="From growing Sri Lankan companies to established brands, we build websites and software focused on measurable business outcomes."
              />

              <ul className="mt-7 space-y-3.5 text-sm font-medium text-[#0b1221]">
                {whyChooseBullets.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-white"
                    >
                      <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button href="/about" variant="primary" size="md">
                  <span>Learn More</span>
                  <span aria-hidden="true">&rarr;</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-[#dce6f5] bg-white p-3 shadow-[0_20px_50px_-15px_rgba(37,99,235,0.12)]">
                <div className="overflow-hidden rounded-[1.25rem]">
                  <Image
                    src="/images/work-dashboard.jpg"
                    alt="Custom business management dashboard engineered by Sevens Solutions"
                    width={960}
                    height={640}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
                  <div className="flex flex-wrap gap-2">
                    {verifiedPlatforms.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#eff6ff] px-3 py-1 text-xs font-medium text-[#2563eb]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#0b1221]">
                    Sri Lanka &amp; Global
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Centered "Our Work" 3-Column Showcase */}
      <Section tone="white" id="projects">
        <Container>
          <SectionHeader
            align="center"
            eyebrow="Our Work"
            title="Ideas we've turned into products."
            description="Sample architectures demonstrating how we build tourism portals, online stores, and operations dashboards."
          />

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {featuredProjects.map((project) => {
              const thumb = projectThumbnails[project.slug];
              return (
                <Link
                  key={project.slug}
                  href={`/portfolio/${project.slug}`}
                  className="soft-card soft-card-hover group flex h-full flex-col overflow-hidden p-3"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#eff6ff]">
                    {thumb ? (
                      <Image
                        src={thumb}
                        alt={project.title}
                        width={640}
                        height={400}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <RetailMockup />
                    )}
                  </div>

                  <div className="flex flex-1 items-center justify-between gap-3 px-2 pb-2 pt-4">
                    <div>
                      <h3 className="text-sm font-bold text-[#0b1221] transition-colors group-hover:text-[#2563eb]">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#748299]">
                        {project.industry} &middot; {project.category}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-sm text-[#2563eb] transition-transform duration-200 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* 4-Column Factual Delivery Commitments Bar */}
          <div className="mt-14 rounded-2xl border border-[#dbeafe] bg-[#f4f8ff] px-6 py-8 sm:px-10">
            <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#dbeafe]">
              {deliveryHighlights.map((item) => (
                <div key={item.label} className="px-4">
                  <p className="text-2xl font-bold tracking-tight text-[#0b1221]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#4b5870]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Process */}
      <ProcessSteps tone="subtle" />

      {/* Lead-Generative Inline Estimate Section */}
      <Section tone="white" id="quick-estimate">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Free Consultation"
                title="Request a project estimate."
                description="Tell us what you want to build. We review your scope, reply within one business day, and share a clear milestone proposal."
              />

              {approvedTestimonials.length > 0 ? (
                <div className="soft-card mt-8 p-6">
                  <p className="text-sm italic leading-relaxed text-[#4b5870]">
                    &ldquo;{approvedTestimonials[0].quote}&rdquo;
                  </p>
                  <p className="mt-3 text-xs font-semibold text-[#0b1221]">
                    {approvedTestimonials[0].author} &middot;{" "}
                    {approvedTestimonials[0].company}
                  </p>
                </div>
              ) : (
                <div className="mt-8 space-y-3 border-t border-[#e5edf8] pt-6 text-sm text-[#4b5870]">
                  <p className="font-semibold text-[#0b1221]">
                    Prefer a quick chat first?
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      href={siteConfig.whatsappUrl}
                      external
                      variant="outline-dark"
                      size="sm"
                      trackingType="whatsapp"
                      trackingSource="home_estimate_section"
                    >
                      Chat on WhatsApp
                    </Button>
                    <Link
                      href="/industries"
                      className="inline-flex items-center px-3 py-2 text-sm font-semibold text-[#2563eb] hover:underline"
                    >
                      Browse Industries &rarr;
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <HeroLeadForm />
            </div>
          </div>
        </Container>
      </Section>

      {/* Dark Navy-to-Cobalt Rounded CTA Banner */}
      <CtaBanner
        title="Let's build something great together."
        description="Get a free consultation and take the first step towards stronger online growth."
        primaryLabel="Get a Free Quote"
        trackingSource="home_final_cta"
      />
    </>
  );
}
