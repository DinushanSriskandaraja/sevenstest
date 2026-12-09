import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { portfolioProjects, getProjectBySlug } from "@/data/portfolio";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";

export function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return buildMetadata({
    title: `${project.title} | Case Study`,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
    keywords: [project.industry, project.serviceType, ...project.technologies],
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
          { name: project.title, path: `/portfolio/${project.slug}` },
        ])}
      />

      <PageHero
        eyebrow={`${project.category} · ${project.industry}`}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: "Portfolio", href: "/portfolio" },
          { label: project.title },
        ]}
        primaryCtaLabel="Discuss a Similar Project"
        trackingSource={`case_study_${project.slug}`}
      />

      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h2 className="text-2xl font-bold text-[#161616]">
                  Project Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#525252]">
                  {project.overview}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#161616]">
                  The Challenge
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#525252]">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#161616]">
                  Proposed &amp; Implemented Solution
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#525252]">
                  {project.solution}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#161616]">
                  Key Features Developed
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm text-[#161616] sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#ed4716]"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-lg border border-[#e5e5e5] bg-[#f7f7f8] p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#161616]">
                  Project Summary
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-[#737373]">Classification</dt>
                    <dd className="font-medium text-[#161616]">
                      {project.category}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#737373]">Client / Project Type</dt>
                    <dd className="font-medium text-[#161616]">
                      {project.clientType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#737373]">Industry</dt>
                    <dd className="font-medium text-[#161616]">
                      {project.industry}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#737373]">Service</dt>
                    <dd className="font-medium text-[#161616]">
                      {project.serviceType}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 border-t border-[#e5e5e5] pt-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
                    Technologies Used
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#e5e5e5] bg-white px-2.5 py-1 text-xs font-medium text-[#161616]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#e5e5e5] bg-white p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#161616]">
                  Observed Outcomes
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#525252]">
                  {project.results.map((res) => (
                    <li key={res} className="flex items-start gap-2">
                      <svg aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#4361ee]" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Ready to Build Something Similar?"
        description="Tell us about your project goals and we will prepare a clear technical recommendation."
        primaryLabel="Discuss Your Project"
        trackingSource={`case_study_cta_${project.slug}`}
      />
    </>
  );
}
