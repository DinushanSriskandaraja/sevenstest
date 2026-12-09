import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { homeServicesOverview } from "@/data/services";
import { portfolioProjects } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { HeroLeadForm } from "@/components/forms/HeroLeadForm";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { siteConfig } from "@/lib/site-config";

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

const serviceIcons: Record<string, React.ReactNode> = {
  "website-development": (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  ),
  "ecommerce-development": (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
  ),
  "web-application-development": (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
    </svg>
  ),
  "mobile-app-development": (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
    </svg>
  ),
  "custom-software-development": (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  "automation-integrations": (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758" />
    </svg>
  ),
};

const projectThumbnails: Record<string, string> = {
  "lanka-boutique-stays-booking-portal": "/images/work-tourism.jpg",
  "operations-workflow-management-dashboard": "/images/work-dashboard.jpg",
};

const differentiators = [
  "Solutions tailored to your business workflows",
  "Mobile-first, WCAG 2.2 AA accessible design",
  "Scalable Next.js, TypeScript & SQL architecture",
  "Security-conscious validation & HTTPS headers",
  "Clear milestone communication & post-launch support",
];

const techStack = [
  "Next.js & React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "React Native & Flutter",
];

export default function HomePage() {
  const featuredProjects = portfolioProjects.slice(0, 3);

  return (
    <>
      {/* Lead-Generative Studio Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f5f7fc] via-white to-white py-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="bg-hero-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_35%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="animate-subtle-pulse pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#4361ee]/[0.08] blur-3xl"
        />

        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <div className="animate-fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-[#e3e9f5] bg-white px-3.5 py-1.5 text-xs font-medium text-[#526075] shadow-2xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#4361ee]" />
                <span>Sri Lanka &amp; International &middot; Response in 1 Business Day</span>
              </div>

              <h1 className="animate-fade-up-delay-1 text-4xl font-bold tracking-[-0.03em] text-[#0b1221] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                Build. Innovate.{" "}
                <span className="text-[#4361ee]">Grow.</span>
              </h1>

              <p className="animate-fade-up-delay-2 mt-4 max-w-lg text-base leading-relaxed text-[#526075] sm:text-lg">
                We build high-converting business websites, e-commerce stores,
                and custom web applications that turn visitors into qualified
                enquiries and streamline daily operations.
              </p>

              <ul className="animate-fade-up-delay-2 mt-6 space-y-2.5 text-sm text-[#0b1221]">
                {[
                  "Custom-scoped proposals with clear milestone pricing",
                  "Mobile-first, SEO-ready & conversion-tracked builds",
                  "Direct discovery call with our engineering team",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eef2ff] text-[#4361ee]"
                    >
                      <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  trackingType="consultation"
                  trackingSource="home_hero"
                >
                  <span>Discuss Your Project</span>
                  <span aria-hidden="true">&rarr;</span>
                </Button>

                <Button
                  href={siteConfig.whatsappUrl}
                  external
                  variant="outline-dark"
                  size="lg"
                  trackingType="whatsapp"
                  trackingSource="home_hero"
                >
                  <span>WhatsApp Us</span>
                </Button>

                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-2 px-2 py-2 text-sm font-semibold text-[#0b1221] transition-colors hover:text-[#4361ee]"
                >
                  <span>Explore Our Work</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>

            <div className="animate-fade-up-delay-2 lg:col-span-6">
              <HeroLeadForm />
            </div>
          </div>
        </Container>
      </section>

      {/* Services Section (1/3 + 2/3 Soft Card Grid) */}
      <Section tone="subtle" id="services">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal direction="left" className="lg:col-span-4">
              <SectionHeader
                eyebrow="Our Services"
                title="End-to-End Digital Solutions"
                description="From concept to launch, we craft websites, online stores, web applications, and custom software that drive measurable growth."
              />
              <Link
                href="/website-development"
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4361ee]"
              >
                <span>Explore All Services</span>
                <span className="transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                  &rarr;
                </span>
              </Link>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-8">
              {homeServicesOverview.map((service, index) => (
                <Reveal key={service.slug} delayMs={index * 65}>
                  <Link
                    href={service.href}
                    className="soft-card soft-card-hover group flex h-full flex-col justify-between p-6"
                  >
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef2ff] text-[#4361ee] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#4361ee] group-hover:text-white">
                          {serviceIcons[service.slug]}
                        </div>
                        <span
                          aria-hidden="true"
                          className="text-sm text-[#4361ee] opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          &#8599;
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-[#0b1221] transition-colors group-hover:text-[#4361ee]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#526075]">
                        {service.shortDescription}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Our Work / Featured Projects (1/3 + 2/3 Visual Cards) */}
      <Section tone="white" id="projects">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-4">
              <SectionHeader
                eyebrow="Our Work"
                title="Ideas We've Turned Into Reality"
                description="Explore our reference architectures and case studies across tourism, retail e-commerce, and operational software."
              />
              <div className="mt-7">
                <Button href="/portfolio" variant="primary" size="md">
                  <span>View Portfolio</span>
                  <span aria-hidden="true">&rarr;</span>
                </Button>
              </div>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:col-span-8">
              {featuredProjects.map((project, idx) => {
                const thumb = projectThumbnails[project.slug];
                return (
                  <Reveal key={project.slug} delayMs={idx * 70}>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="soft-card soft-card-hover group flex h-full flex-col overflow-hidden"
                    >
                      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#eef2f7]">
                        {thumb ? (
                          <Image
                            src={thumb}
                            alt={project.title}
                            width={640}
                            height={440}
                            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e8eef7] to-[#d9e2f1] p-4">
                            <div className="w-full max-w-[240px] overflow-hidden rounded-xl border border-slate-700/40 bg-[#0b1221] p-3.5 text-white shadow-xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">
                              <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[9px] text-slate-400">
                                <span className="font-semibold tracking-wider text-white">CEYLON RETAIL</span>
                                <span className="rounded-full bg-[#4361ee]/30 px-2 py-0.5 text-[#8ea4ff]">BAG (2)</span>
                              </div>
                              <div className="mt-2.5 grid grid-cols-2 gap-2">
                                <div className="rounded-lg bg-white/[0.06] p-2">
                                  <div className="h-9 rounded bg-gradient-to-br from-[#4361ee]/60 to-slate-800" />
                                  <div className="mt-1.5 h-1.5 w-12 rounded bg-white/80" />
                                  <div className="mt-1 flex items-center justify-between">
                                    <span className="text-[8px] font-medium text-[#8ea4ff]">LKR 6,500</span>
                                    <span className="h-2.5 w-2.5 rounded-full bg-[#4361ee]" />
                                  </div>
                                </div>
                                <div className="rounded-lg bg-white/[0.06] p-2">
                                  <div className="h-9 rounded bg-gradient-to-br from-slate-600 to-slate-800" />
                                  <div className="mt-1.5 h-1.5 w-10 rounded bg-white/80" />
                                  <div className="mt-1 flex items-center justify-between">
                                    <span className="text-[8px] font-medium text-[#8ea4ff]">LKR 4,200</span>
                                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0b1221]/25 to-transparent"
                        />
                        <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#0b1221] shadow-sm backdrop-blur-xs">
                          {project.industry.split(" ")[0]}
                        </span>
                      </div>

                      <div className="flex flex-1 items-center justify-between gap-3 p-4 sm:p-5">
                        <div>
                          <h3 className="text-sm font-semibold text-[#0b1221] transition-colors group-hover:text-[#4361ee]">
                            {project.title}
                          </h3>
                          <p className="mt-0.5 text-[11px] text-[#7c899d]">
                            {project.category}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="shrink-0 text-sm text-[#526075] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#4361ee]"
                        >
                          &rarr;
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Container>
      </Section>

      {/* Our Process */}
      <ProcessSteps tone="subtle" />

      {/* Trust & Why Choose Sevens Solutions (1/3 + 2/3 Wide Card) */}
      <Section tone="white" id="why-us">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-4">
              <SectionHeader
                eyebrow="Why Sevens Solutions"
                title="Built for Reliability & Long-Term Growth"
                description="A Sri Lanka-based software development partner focused on clean architecture, security, and practical business outcomes."
              />
              <Link
                href="/about"
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4361ee]"
              >
                <span>About Sevens Solutions</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-8">
              <div className="soft-card overflow-hidden">
                <div className="grid md:grid-cols-12">
                  <div className="relative min-h-[220px] bg-[#f2f5fb] md:col-span-5">
                    <Image
                      src="/images/hero-laptop.jpg"
                      alt="Sevens Solutions studio workspace"
                      width={800}
                      height={600}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8 md:col-span-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4361ee]">
                      Engineering Standards
                    </p>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#0b1221]">
                      {differentiators.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4361ee]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 border-t border-[#edf1f7] pt-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7c899d]">
                        Core Stack
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#e7ecf3] bg-[#f7f9fc] px-2.5 py-1 text-xs font-medium text-[#0b1221]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Dark Rounded CTA Banner */}
      <CtaBanner
        title="Ready to Build Something Great?"
        description="Have a project in mind? Let's discuss your requirements and explore how we can help."
        primaryLabel="Contact Us"
        trackingSource="home_final_cta"
      />
    </>
  );
}
