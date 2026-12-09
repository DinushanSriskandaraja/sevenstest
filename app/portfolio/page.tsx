import Image from "next/image";
import Link from "next/link";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { portfolioProjects } from "@/data/portfolio";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = buildMetadata({
  title: "Portfolio & Case Studies | Sevens Solutions Sri Lanka",
  description:
    "Explore website development, e-commerce, and custom web application case studies and reference architectures by Sevens Solutions.",
  path: "/portfolio",
  keywords: [
    "website development portfolio Sri Lanka",
    "software development case studies",
    "Sevens Solutions work",
  ],
});

const projectThumbnails: Record<string, string> = {
  "lanka-boutique-stays-booking-portal": "/images/work-tourism.jpg",
  "operations-workflow-management-dashboard": "/images/work-dashboard.jpg",
};

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ])}
      />

      <PageHero
        eyebrow="Portfolio & Case Studies"
        title="Sample Architectures & Case Studies"
        description="Review our structured sample architectures demonstrating how we build websites, online stores, and custom web applications. Each item is clearly labelled as a sample reference build."
        breadcrumbs={[{ label: "Portfolio" }]}
        trackingSource="portfolio_index"
      />

      <Section tone="white">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {portfolioProjects.map((project, idx) => {
              const thumb = projectThumbnails[project.slug];
              return (
                <Reveal key={project.slug} delayMs={idx * 70}>
                  <article className="soft-card soft-card-hover group flex h-full flex-col overflow-hidden">
                    {thumb ? (
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#eef2f7]">
                        <Image
                          src={thumb}
                          alt={project.title}
                          width={800}
                          height={450}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                    ) : null}

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="rounded-full bg-[#eef2ff] px-3 py-1 font-medium text-[#4361ee]">
                            {project.industry}
                          </span>
                          <span className="text-[#7c899d]">{project.category}</span>
                        </div>

                        <h2 className="mt-4 text-xl font-semibold tracking-tight text-[#0b1221] sm:text-2xl">
                          {project.title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[#526075]">
                          {project.summary}
                        </p>

                        <div className="mt-4 space-y-2 text-sm text-[#526075]">
                          <p>
                            <strong className="font-medium text-[#0b1221]">
                              Challenge:
                            </strong>{" "}
                            {project.challenge}
                          </p>
                          <p>
                            <strong className="font-medium text-[#0b1221]">
                              Solution:
                            </strong>{" "}
                            {project.solution}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[#e7ecf3] bg-[#f7f9fc] px-2.5 py-0.5 text-xs text-[#526075]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 border-t border-[#edf1f7] pt-4">
                        <Link
                          href={`/portfolio/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1221] transition-colors group-hover:text-[#4361ee]"
                        >
                          <span>View full case study</span>
                          <span className="transition-transform duration-200 group-hover:translate-x-1">
                            &rarr;
                          </span>
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Want to Discuss a Similar Project?"
        description="Share your requirements and we will walk you through how we would structure and deliver your solution."
        trackingSource="portfolio_cta"
      />
    </>
  );
}
