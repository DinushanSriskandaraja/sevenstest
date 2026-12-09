import type { IndustryData } from "@/data/industries";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export function IndustryPageTemplate({
  industry,
}: {
  industry: IndustryData;
}) {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: industry.heroTitle,
            description: industry.seoDescription,
            path: industry.path,
            serviceType: industry.primaryKeyword,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
            { name: industry.name, path: industry.path },
          ]),
        ]}
      />

      <PageHero
        eyebrow={industry.heroEyebrow}
        title={industry.heroTitle}
        description={industry.heroDescription}
        breadcrumbs={[
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
        primaryCtaLabel="Discuss Your Project"
        trackingSource={`industry_${industry.slug}`}
      />

      <Section tone="white">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Sector Context"
              title={`Digital Challenges in ${industry.name}`}
              description="We address the specific operational and customer-experience bottlenecks facing businesses in this sector."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {industry.challenges.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 70}>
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

      <Section tone="subtle">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Recommended Approach"
              title="Relevant Digital Solutions"
              description="Practical systems designed around how your customers search, evaluate, and transact."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {industry.solutions.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 70}>
                <div className="soft-card soft-card-hover h-full p-6">
                  <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#eef2ff] text-xs font-semibold text-[#4361ee]">
                    0{idx + 1}
                  </div>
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

      <Section tone="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-6">
              <SectionHeader
                eyebrow="Key Features"
                title={`Built-In Capabilities for ${industry.name}`}
              />
              <ul className="mt-6 space-y-3">
                {industry.features.map((feat) => (
                  <li
                    key={feat}
                    className="soft-card flex items-start gap-3 px-4 py-3.5 text-sm text-[#0b1221]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#4361ee]"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6">
              <div className="soft-card p-6 sm:p-8">
                <span className="inline-block rounded-full bg-[#eef2ff] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4361ee]">
                  {industry.exampleSummary.label}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-[#0b1221]">
                  {industry.exampleSummary.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526075]">
                  {industry.exampleSummary.description}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[#edf1f7] pt-4 text-sm text-[#0b1221]">
                  {industry.exampleSummary.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <svg aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#4361ee]" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <FaqSection faqs={industry.faqs} tone="subtle" />

      <CtaBanner
        title={industry.ctaTitle}
        description={industry.ctaDescription}
        primaryLabel="Request a Consultation"
        trackingSource={`industry_cta_${industry.slug}`}
      />
    </>
  );
}
