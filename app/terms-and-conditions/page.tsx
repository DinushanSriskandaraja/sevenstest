import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = buildMetadata({
  title: "Terms & Conditions | Sevens Solutions",
  description:
    "Website terms of use and general service engagement terms for Sevens Solutions.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms-and-conditions" },
        ])}
      />

      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Terms governing the use of the Sevens Solutions website and general project enquiries."
        breadcrumbs={[{ label: "Terms & Conditions" }]}
        showWhatsApp={false}
      />

      <Section tone="white">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-[#525252] sm:text-base">
            <p className="text-xs text-[#737373]">Last updated: December 2026</p>

            <section>
              <h2 className="text-xl font-bold text-[#161616]">
                1. Website Use
              </h2>
              <p className="mt-2">
                By accessing this website, you agree to use it lawfully and not
                attempt to disrupt, probe, or bypass security controls, forms, or
                server infrastructure.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#161616]">
                2. Project Proposals &amp; Agreements
              </h2>
              <p className="mt-2">
                Information on this website—including service descriptions,
                reference architectures, and articles—is provided for general
                informational purposes. All commercial software or website
                development engagements are governed by a separate written
                proposal and statement of work signed by both parties.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#161616]">
                3. Intellectual Property
              </h2>
              <p className="mt-2">
                All original text, design layouts, and brand assets published on
                this website belong to {siteConfig.name} unless otherwise noted.
                Intellectual property ownership for custom client deliverables is
                defined in the respective project agreement.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#161616]">
                4. Contact
              </h2>
              <p className="mt-2">
                For questions regarding these terms, contact{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-[#ed4716] underline"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  );
}
