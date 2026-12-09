import Link from "next/link";
import type { ServiceDetailData } from "@/data/services";
import { portfolioProjects } from "@/data/portfolio";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export function ServicePageTemplate({
  service,
}: {
  service: ServiceDetailData;
}) {
  const relatedProjects = portfolioProjects.slice(0, 2);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: service.heroTitle,
            description: service.seoDescription,
            path: service.path,
            serviceType: service.primaryKeyword,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: service.primaryKeyword, path: service.path },
          ]),
        ]}
      />

      <PageHero
        eyebrow={service.heroEyebrow}
        title={service.heroTitle}
        description={service.heroDescription}
        breadcrumbs={[{ label: service.heroEyebrow }]}
        primaryCtaLabel="Request a Consultation"
        trackingSource={`service_${service.slug}`}
      />

      <Section tone="white">
        <Container>
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4361ee]">
                  Overview
                </p>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1221] sm:text-3xl">
                  {service.introTitle}
                </h2>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-[#526075] lg:col-span-7">
                {service.introParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section tone="subtle">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-4">
              <SectionHeader
                eyebrow="Business Challenges"
                title="Problems We Solve"
                description="Focused engineering aimed at measurable operational and commercial improvements."
              />
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {service.problemsSolved.map((item, idx) => (
                <Reveal key={item.title} delayMs={idx * 65}>
                  <div className="soft-card soft-card-hover h-full p-6">
                    <h3 className="text-base font-semibold text-[#0b1221]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#526075]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {service.typesSection ? (
        <Section tone="white">
          <Container>
            <Reveal>
              <SectionHeader
                eyebrow="Solution Scope"
                title={service.typesSection.title}
                description={service.typesSection.description}
              />
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {service.typesSection.items.map((item, idx) => (
                <Reveal key={item.title} delayMs={idx * 55}>
                  <div className="soft-card soft-card-hover h-full p-6">
                    <h3 className="text-base font-semibold text-[#0b1221]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#526075]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <Section tone={service.typesSection ? "subtle" : "white"} id="automation">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Capabilities"
              title={service.capabilitiesTitle}
              description={service.capabilitiesDescription}
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((cap, idx) => (
              <Reveal key={cap.title} delayMs={idx * 55}>
                <div className="soft-card soft-card-hover h-full p-6">
                  <div className="mb-3.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef2ff] text-xs font-semibold text-[#4361ee]">
                    0{idx + 1}
                  </div>
                  <h3 className="text-base font-semibold text-[#0b1221]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526075]">
                    {cap.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <ProcessSteps tone={service.typesSection ? "white" : "subtle"} />

      <Section tone={service.typesSection ? "subtle" : "white"}>
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeader
                eyebrow="Reference Work"
                title="Architecture & Project Examples"
                description="Explore how we structure real-world web and software systems."
              />
              <Link
                href="/portfolio"
                className="group inline-flex items-center gap-1 text-sm font-semibold text-[#4361ee]"
              >
                <span>View all case studies</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {relatedProjects.map((project, idx) => (
              <Reveal key={project.slug} delayMs={idx * 80}>
                <article className="soft-card soft-card-hover flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-[#eef2ff] px-3 py-1 font-medium text-[#4361ee]">
                        {project.industry}
                      </span>
                      <span className="text-[#7c899d]">{project.category}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-[#0b1221]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#526075]">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#edf1f7]">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1221] hover:text-[#4361ee]"
                    >
                      <span>Read case study</span>
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <FaqSection
        faqs={service.faqs}
        tone={service.typesSection ? "white" : "subtle"}
      />

      <CtaBanner
        title={service.ctaTitle}
        description={service.ctaDescription}
        primaryLabel="Get a Project Estimate"
        trackingSource={`service_cta_${service.slug}`}
      />
    </>
  );
}
