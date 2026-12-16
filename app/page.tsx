import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { homeServicesOverview } from "@/data/services";
import { portfolioProjects } from "@/data/portfolio";
import {
  approvedClientLogos,
  approvedTestimonials,
} from "@/config/testimonials";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HeroLeadForm } from "@/components/forms/HeroLeadForm";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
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

const iconStrokeProps = {
  "aria-hidden": true,
  className: "h-5 w-5",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 1.75,
} as const;

const serviceIcons: Record<string, ReactNode> = {
  "website-development": (
    <svg {...iconStrokeProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25z" />
    </svg>
  ),
  "ecommerce-development": (
    <svg {...iconStrokeProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
  ),
  "web-application-development": (
    <svg {...iconStrokeProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  ),
  "mobile-app-development": (
    <svg {...iconStrokeProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
    </svg>
  ),
  "custom-software-development": (
    <svg {...iconStrokeProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 13.5V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m12-3V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m-6-9V3.75m0 3.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 9.75V10.5" />
    </svg>
  ),
  "automation-integrations": (
    <svg {...iconStrokeProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
    </svg>
  ),
};

const projectThumbnails: Record<string, string> = {
  "lanka-boutique-stays-booking-portal": "/images/work-tourism.jpg",
  "operations-workflow-management-dashboard": "/images/work-dashboard.jpg",
};

const projectFrameBackgrounds = [
  "bg-forest",
  "bg-accent",
  "bg-frame-soft",
] as const;

const engineeringPillars = [
  {
    title: "Built around your business",
    description:
      "We scope every feature around your actual customer journey and internal workflow—never bloated templates.",
  },
  {
    title: "Fast, accessible, mobile-first",
    description:
      "Lightweight pages, clean semantics, and WCAG-conscious contrast so visitors convert smoothly on any device.",
  },
  {
    title: "Secure and maintainable",
    description:
      "Server-side validation, strict security headers, and readable TypeScript code you fully own.",
  },
  {
    title: "Direct communication",
    description:
      "Work directly with the engineers building your product—clear milestones, fast replies, and post-launch support.",
  },
];

export default function HomePage() {
  const featuredProjects = portfolioProjects.slice(0, 3);
  const testimonial = approvedTestimonials[0];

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

      {/* 1. Warm Cream Editorial Hero + Forest Green Estimate Card */}
      <section className="bg-page pb-16 pt-10 text-ink sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <div className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-pill px-3.5 py-1.5 text-xs font-medium text-forest">
                <span>Colombo-based &middot; Serving Sri Lankan &amp; international businesses</span>
              </div>

              <h1 className="animate-fade-up-delay-1 mt-6 text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                Website development for Sri Lankan businesses that want{" "}
                <span className="relative z-0 inline-block">
                  more enquiries.
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1 -z-10 h-2.5 rounded-xs bg-accent/85"
                  />
                </span>
              </h1>

              <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-base leading-relaxed text-body sm:text-lg">
                We design and build fast websites, online stores, and custom
                software. Tell us what you need and we will reply with a clear
                estimate within one business day.
              </p>

              <div className="animate-fade-up-delay-2 mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { label: "Reply in", value: "1 business day" },
                  { label: "Built on", value: "Clean codebase" },
                  { label: "Ownership", value: "Your code" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-ink/10 bg-card p-4"
                  >
                    <p className="text-[11px] font-medium text-muted">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-sm font-bold text-ink">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="animate-fade-up-delay-3 mt-7">
                <Link
                  href="#services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/35 underline-offset-4 transition-colors hover:decoration-ink"
                >
                  <span>Explore our work &amp; services</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            <div className="animate-fade-up-delay-2 lg:col-span-5">
              <HeroLeadForm />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Brands Worked With Logo Strip */}
      <div className="border-y border-white/10 bg-ink py-5 text-on-dark">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <span className="shrink-0 text-xs font-medium text-on-dark-subtle">
              Brands we&apos;ve worked with:
            </span>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {approvedClientLogos.length > 0
                ? approvedClientLogos.map((brand) =>
                    brand.imageSrc ? (
                      <Image
                        key={brand.name}
                        src={brand.imageSrc}
                        alt={brand.name}
                        width={120}
                        height={32}
                        className="h-7 w-auto object-contain opacity-90 transition-opacity hover:opacity-100"
                      />
                    ) : (
                      <span
                        key={brand.name}
                        className="text-sm font-semibold tracking-wide text-on-dark"
                      >
                        {brand.name}
                      </span>
                    )
                  )
                : [
                    {
                      id: "01",
                      mark: (
                        <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                          <rect x="3" y="3" width="8" height="8" rx="2" />
                          <rect x="13" y="13" width="8" height="8" rx="2" opacity="0.6" />
                          <circle cx="17" cy="7" r="4" opacity="0.85" />
                        </svg>
                      ),
                    },
                    {
                      id: "02",
                      mark: (
                        <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2L21 7v10l-9 5-9-5V7l9-5z" opacity="0.85" />
                        </svg>
                      ),
                    },
                    {
                      id: "03",
                      mark: (
                        <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="9" cy="12" r="6" opacity="0.85" />
                          <circle cx="15" cy="12" r="6" opacity="0.55" />
                        </svg>
                      ),
                    },
                    {
                      id: "04",
                      mark: (
                        <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M4 18L12 4l8 14H4z" opacity="0.85" />
                        </svg>
                      ),
                    },
                    {
                      id: "05",
                      mark: (
                        <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                          <rect x="4" y="4" width="16" height="4" rx="2" />
                          <rect x="4" y="10" width="12" height="4" rx="2" opacity="0.75" />
                          <rect x="4" y="16" width="8" height="4" rx="2" opacity="0.5" />
                        </svg>
                      ),
                    },
                  ].map((slot) => (
                    <div
                      key={slot.id}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-on-dark-muted"
                    >
                      <span className="text-accent">{slot.mark}</span>
                      <span>Client Logo {slot.id}</span>
                    </div>
                  ))}
            </div>
          </div>
        </Container>
      </div>

      {/* 3. Services Section on Warm Cream */}
      <section className="bg-page py-20 sm:py-24" id="services">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-body">
                  Services
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
                  Everything you need to grow online.
                </h2>
              </div>
              <Link
                href="/website-development"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-forest"
              >
                <span>All services</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {homeServicesOverview.map((service, idx) => {
              const isAmber = idx % 2 === 1;
              return (
                <Reveal key={service.slug} delayMs={idx * 55}>
                  <Link
                    href={service.href}
                    className="soft-card-hover flex h-full flex-col rounded-2xl border border-ink/10 bg-card p-6"
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        isAmber
                          ? "bg-accent-tint text-accent-tint-text"
                          : "bg-pill text-forest"
                      }`}
                    >
                      {serviceIcons[service.slug]}
                    </div>
                    <h3 className="mt-5 text-base font-bold tracking-tight text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      {service.shortDescription}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. Portfolio Section on Warm Sand */}
      <section className="bg-alt py-20 sm:py-24" id="portfolio">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-body">
                  Our Work
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
                  Ideas we&apos;ve turned into products.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
                  Sample architectures showing how we approach business websites,
                  e-commerce, and custom web applications.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/35 underline-offset-4 transition-colors hover:decoration-ink"
              >
                <span>View portfolio</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {featuredProjects.map((project, idx) => {
              const thumb = projectThumbnails[project.slug];
              const frameBg =
                projectFrameBackgrounds[idx % projectFrameBackgrounds.length];
              return (
                <Reveal key={project.slug} delayMs={idx * 70}>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="group block h-full"
                  >
                    <div
                      className={`flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl p-5 transition-transform duration-300 group-hover:-translate-y-1 ${frameBg}`}
                    >
                      {thumb ? (
                        <div className="relative h-full w-full overflow-hidden rounded-xl border border-black/10 bg-white shadow-md">
                          <Image
                            src={thumb}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between rounded-xl border border-black/10 bg-card p-4 shadow-md">
                          <div className="flex items-center justify-between border-b border-ink/10 pb-2 text-[10px] font-semibold text-ink">
                            <span>{project.industry}</span>
                            <span className="rounded-full bg-pill px-2 py-0.5 text-forest">
                              Sample Build
                            </span>
                          </div>
                          <div className="my-auto grid grid-cols-2 gap-2.5 pt-3">
                            <div className="rounded-lg bg-forest p-3 text-on-dark">
                              <div className="text-[10px] text-on-dark-muted">
                                Conversion
                              </div>
                              <div className="mt-1 text-xs font-bold">
                                Mobile-First
                              </div>
                            </div>
                            <div className="rounded-lg bg-page p-3 text-ink">
                              <div className="text-[10px] text-muted">
                                Stack
                              </div>
                              <div className="mt-1 text-xs font-bold">
                                Next.js + API
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-body">
                      {project.category} &middot; {project.industry}
                    </p>
                    <h3 className="mt-1.5 text-base font-bold tracking-tight text-ink transition-colors group-hover:text-forest">
                      {project.title}
                    </h3>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 5. Deep Forest Green 7-Step Process Section */}
      <ProcessSteps tone="dark" />

      {/* 6. Why Sevens Solutions / Engineering Standards on Warm Cream */}
      <section className="bg-page py-20 sm:py-24" id="why-us">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-body">
                {testimonial ? "Client Testimonials" : "Why Sevens Solutions"}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
                {testimonial
                  ? "What our clients say."
                  : "Quiet, reliable engineering."}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-body sm:text-base">
                {testimonial
                  ? "Verified feedback from businesses we have partnered with."
                  : "We focus on clean software, honest timelines, and systems that keep working long after launch."}
              </p>
              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/35 underline-offset-4 transition-colors hover:decoration-ink"
                >
                  <span>About us</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              {testimonial ? (
                <blockquote className="rounded-2xl border border-ink/10 bg-card p-8 sm:p-10">
                  <p className="text-lg leading-relaxed text-ink">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <footer className="mt-6 text-sm font-semibold text-ink">
                    {testimonial.author}{" "}
                    <span className="font-normal text-body">
                      &middot; {testimonial.role}, {testimonial.company}
                    </span>
                  </footer>
                </blockquote>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  {engineeringPillars.map((pillar, idx) => (
                    <Reveal key={pillar.title} delayMs={idx * 60}>
                      <div className="h-full rounded-2xl border border-ink/10 bg-card p-6">
                        <h3 className="text-base font-bold tracking-tight text-ink">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-body">
                          {pillar.description}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Client Testimonials Section */}
      <TestimonialsCarousel />

      {/* 8. Centered CTA Card */}
      <CtaBanner
        title="Have a project in mind?"
        description="Tell us a little about your goals and timeline. We reply within one business day."
        primaryLabel="Start a project"
        primaryHref="/contact"
      />
    </>
  );
}
