import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { insightArticles } from "@/data/insights";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { InsightsExplorer } from "@/components/insights/InsightsExplorer";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = buildMetadata({
  title: "Insights & Guides | Website & Software Development Sri Lanka",
  description:
    "Practical guides for business owners on website development costs, e-commerce planning, custom software, and digital transformation in Sri Lanka.",
  path: "/insights",
  keywords: [
    "website development Sri Lanka",
    "business technology Sri Lanka",
    "e-commerce guides",
  ],
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />

      <PageHero
        eyebrow="Insights & Guides"
        title="Practical Guides on Websites, E-commerce & Business Software"
        description="Clear, jargon-free articles written for business owners and decision-makers evaluating digital investments."
        breadcrumbs={[{ label: "Insights" }]}
        primaryCtaLabel="Discuss Your Project"
        trackingSource="insights_index"
      />

      <Section tone="white">
        <Container>
          <InsightsExplorer articles={insightArticles} />
        </Container>
      </Section>

      <CtaBanner
        title="Need Advice on Your Next Digital Project?"
        description="Ask our engineering team about scope, architecture, or timelines for your website or software build."
        trackingSource="insights_cta"
      />
    </>
  );
}
