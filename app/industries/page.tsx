import Link from "next/link";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { industriesData } from "@/data/industries";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = buildMetadata({
  title: "Industries We Support | Website & Software Solutions Sri Lanka",
  description:
    "Explore sector-specific website and software solutions by Sevens Solutions for Tourism & Hospitality, Retail, Education, and Professional Services in Sri Lanka.",
  path: "/industries",
  keywords: [
    "website development for hotels",
    "website development for retail businesses",
    "software development company Sri Lanka",
  ],
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />

      <PageHero
        eyebrow="Industries"
        title="Digital Solutions Shaped Around Your Industry"
        description="Every sector has distinct buyer expectations and operational workflows. Explore how we structure websites, online stores, and custom systems for key industries."
        breadcrumbs={[{ label: "Industries" }]}
        trackingSource="industries_hub"
      />

      <Section tone="white">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {industriesData.map((ind, idx) => (
              <Reveal key={ind.slug} delayMs={idx * 70}>
                <article className="soft-card soft-card-hover group flex h-full flex-col justify-between p-6 sm:p-8">
                  <div>
                    <span className="inline-block rounded-[6px] border border-ink/[0.08] bg-card px-2.5 py-1 text-xs font-medium text-forest">
                      {ind.primaryKeyword}
                    </span>
                    <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink">
                      {ind.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
                      {ind.shortDescription}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm text-body">
                      {ind.features.slice(0, 3).map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-forest"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={ind.path}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-forest"
                    >
                      <span>Explore {ind.name} solutions</span>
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

      <CtaBanner
        title="Operating in Another Sector?"
        description="We build custom websites and business software across real estate, logistics, healthcare, and manufacturing. Tell us what your team needs."
        trackingSource="industries_hub_cta"
      />
    </>
  );
}
