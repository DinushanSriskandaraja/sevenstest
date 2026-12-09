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
import { Reveal } from "@/components/ui/Reveal";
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
  className: "h-5 w-5",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 1.6,
} as const;

const serviceIcons: Record<string, ReactNode> = {
  "website-development": (
    <svg {...iconProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3M3.6 9h16.8M3.6 15h16.8" />
    </svg>
  ),
  "ecommerce-development": (
    <svg {...iconProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
  ),
  "web-application-development": (
    <svg {...iconProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25z" />
    </svg>
  ),
  "mobile-app-development": (
    <svg {...iconProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
    </svg>
  ),
  "custom-software-development": (
    <svg {...iconProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 13.5V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m12-3V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m-6-9V3.75m0 3.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 9.75V10.5" />
    </svg>
  ),
  "automation-integrations": (
    <svg {...iconProps}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
    </svg>
  ),
};

const projectThumbnails: Record<string, string> = {
  "lanka-boutique-stays-booking-portal": "/images/work-tourism.jpg",
  "operations-workflow-management-dashboard": "/images/work-dashboard.jpg",
};

const principles = [
  {
    title: "Built around your business",
    description:
      "We start with your goals and workflows, not a template, so every feature has a purpose.",
  },
  {
    title: "Fast, accessible, mobile-first",
    description:
      "Responsive layouts, WCAG 2.2 AA contrast, and quick loading on real Sri Lankan connections.",
  },
  {
    title: "Secure and scalable",
    description:
      "Server-side validation, security headers, and clean architecture that grows with you.",
  },
  {
    title: "Clear communication",
    description:
      "Fixed milestones, honest timelines, and direct access to the people building your product.",
  },
];

function RetailMockup() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#eef1f7] p-6">
      <div className="w-full max-w-[250px] rounded-xl bg-[#0b1221] p-4 text-white shadow-xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
        <div className="flex items-center justify-between pb-3 text-[9px] text-slate-400">
          <span className="font-semibold tracking-wider text-white">CEYLON RETAIL</span>
          <span>Bag (2)</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { price: "LKR 6,500", tone: "from-[#4361ee]/60 to-slate-800" },
            { price: "LKR 4,200", tone: "from-slate-600 to-slate-800" },
          ].map((item) => (
            <div key={item.price} className="rounded-lg bg-white/[0.06] p-2">
              <div className={`h-10 rounded bg-gradient-to-br ${item.tone}`} />
              <div className="mt-2 h-1.5 w-12 rounded bg-white/70" />
              <span className="mt-1.5 block text-[8px] text-[#8ea4ff]">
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

      {/* Hero */}
      <section className="relative overflow-hidden bg-white pb-24 pt-16 sm:pb-28 sm:pt-20 lg:pb-36 lg:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-gradient-to-b from-[#f4f6fc] to-transparent"
        />
        <div
          aria-hidden="true"
          className="animate-subtle-pulse pointer-events-none absolute -top-40 right-[10%] h-[28rem] w-[28rem] rounded-full bg-[#4361ee]/[0.06] blur-3xl"
        />

        <Container className="relative">
          <div className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-20">
            <div className="lg:col-span-6">
              <p className="animate-fade-up inline-flex items-center gap-2 text-xs font-medium text-[#5b6779]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4361ee]" />
                Replies within one business day
              </p>

              <h1 className="animate-fade-up-delay-1 mt-6 text-4xl font-semibold tracking-[-0.035em] text-[#0b1221] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.05]">
                Website development company in Sri Lanka,{" "}
                <span className="text-[#4361ee]">built for growth.</span>
              </h1>

              <p className="animate-fade-up-delay-2 mt-7 max-w-md text-lg leading-relaxed text-[#5b6779]">
                Business websites, online stores, and custom software that turn
                visitors into enquiries.
              </p>

              <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap items-center gap-3">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  trackingType="consultation"
                  trackingSource="home_hero"
                >
                  <span>Discuss your project</span>
                  <span aria-hidden="true">&rarr;</span>
                </Button>
                <Button
                  href={siteConfig.whatsappUrl}
                  external
                  variant="ghost"
                  size="lg"
                  trackingType="whatsapp"
                  trackingSource="home_hero"
                >
                  WhatsApp us
                </Button>
              </div>

              <div className="animate-fade-up-delay-3 mt-14">
                {testimonial ? (
                  <blockquote className="max-w-md text-sm leading-relaxed text-[#5b6779]">
                    &ldquo;{testimonial.quote}&rdquo;
                    <footer className="mt-2 text-xs font-medium text-[#0b1221]">
                      {testimonial.author}, {testimonial.company}
                    </footer>
                  </blockquote>
                ) : (
                  <>
                    <p className="text-xs text-[#9aa5b5]">Built with</p>
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#7c899d]">
                      {verifiedPlatforms.map((platform) => (
                        <span key={platform}>{platform}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="animate-fade-up-delay-2 lg:col-span-6">
              <HeroLeadForm />
            </div>
          </div>
        </Container>
      </section>

      {/* Services */}
      <Section tone="subtle" id="services">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeader
                eyebrow="Services"
                title="Everything you need to grow online."
              />
              <Link
                href="/website-development"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#0b1221] hover:text-[#4361ee]"
              >
                All services
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
            {homeServicesOverview.map((service, index) => (
              <Reveal key={service.slug} delayMs={index * 60}>
                <Link
                  href={service.href}
                  className="soft-card soft-card-hover group flex h-full flex-col p-8"
                >
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f1f4fb] text-[#0b1221] transition-colors duration-300 group-hover:bg-[#4361ee] group-hover:text-white">
                      {serviceIcons[service.slug]}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[#c3cad6] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4361ee]"
                    >
                      &#8599;
                    </span>
                  </div>
                  <h3 className="mt-10 text-lg font-semibold tracking-tight text-[#0b1221]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6b7789]">
                    {service.shortDescription}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Work */}
      <Section tone="white" id="projects">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeader
                eyebrow="Selected work"
                title="Ideas we've turned into products."
                description="Sample architectures showing how we approach tourism, retail, and operations software."
              />
              <Link
                href="/portfolio"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#0b1221] hover:text-[#4361ee]"
              >
                View portfolio
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-8 md:grid-cols-3 lg:mt-20">
            {featuredProjects.map((project, idx) => {
              const thumb = projectThumbnails[project.slug];
              return (
                <Reveal key={project.slug} delayMs={idx * 80}>
                  <Link href={`/portfolio/${project.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#eef1f7]">
                      {thumb ? (
                        <Image
                          src={thumb}
                          alt={project.title}
                          width={720}
                          height={540}
                          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                        />
                      ) : (
                        <RetailMockup />
                      )}
                    </div>
                    <div className="mt-5">
                      <p className="text-xs text-[#7c899d]">
                        {project.industry} &middot; {project.category}
                      </p>
                      <h3 className="mt-1.5 text-base font-semibold tracking-tight text-[#0b1221] transition-colors group-hover:text-[#4361ee]">
                        {project.title}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Process */}
      <ProcessSteps tone="subtle" />

      {/* Why us */}
      <Section tone="white" id="why-us">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <SectionHeader
                eyebrow="Why Sevens Solutions"
                title="Quiet, reliable engineering."
                description="No inflated promises. Just well-built software, delivered on time, and supported after launch."
              />
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-[#0b1221] hover:text-[#4361ee]"
              >
                About us
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </Reveal>

            <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-7">
              {principles.map((item, idx) => (
                <Reveal key={item.title} delayMs={idx * 70}>
                  <div className="border-t border-[#e6ebf3] pt-6">
                    <h3 className="text-base font-semibold text-[#0b1221]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6b7789]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Have a project in mind?"
        description="Let's talk through your requirements. We reply within one business day."
        primaryLabel="Start your project"
        trackingSource="home_final_cta"
      />
    </>
  );
}
