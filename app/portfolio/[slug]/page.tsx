import { Suspense } from "react";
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

async function CaseStudyContent({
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
                <h2 className="text-2xl font-bold text-ink">
                  Project Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-body">
                  {project.overview}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-ink">
                  The Challenge
                </h2>
                <p className="mt-3 text-base leading-relaxed text-body">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-ink">
                  Proposed &amp; Implemented Solution
                </h2>
                <p className="mt-3 text-base leading-relaxed text-body">
                  {project.solution}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-ink">
                  Key Features Developed
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm text-ink sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-forest"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-lg border border-line bg-page p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-ink">
                  Project Summary
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-muted">Classification</dt>
                    <dd className="font-medium text-ink">
                      {project.category}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Client / Project Type</dt>
                    <dd className="font-medium text-ink">
                      {project.clientType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Industry</dt>
                    <dd className="font-medium text-ink">
                      {project.industry}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Service</dt>
                    <dd className="font-medium text-ink">
                      {project.serviceType}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 border-t border-line pt-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Technologies Used
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-line bg-card px-2.5 py-1 text-xs font-medium text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-line bg-white p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-ink">
                  Observed Outcomes
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-body">
                  {project.results.map((res) => (
                    <li key={res} className="flex items-start gap-2">
                      <svg aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-forest" viewBox="0 0 20 20" fill="currentColor">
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

export default function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-page" />}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}
