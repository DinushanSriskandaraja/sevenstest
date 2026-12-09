import Link from "next/link";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = buildMetadata({
  title: "Privacy Policy | Sevens Solutions",
  description:
    "How Sevens Solutions collects, uses, and protects personal information submitted through our website, in line with Sri Lankan and international privacy standards.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <PageHero
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        description="How Sevens Solutions collects, uses, stores, and protects personal data submitted through our website."
        breadcrumbs={[{ label: "Privacy Policy" }]}
        showWhatsApp={false}
      />

      <Section tone="white">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-[#525252] sm:text-base">
            <p className="text-xs text-[#737373]">Last updated: December 2026</p>

            <section>
              <h2 className="text-xl font-bold text-[#161616]">
                1. Who We Are
              </h2>
              <p className="mt-2">
                {siteConfig.name} provides website development, e-commerce
                development, web application, mobile application, and custom
                software development services from {siteConfig.country}. You can
                contact us regarding privacy matters at{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-[#ed4716] underline"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#161616]">
                2. Information We Collect
              </h2>
              <p className="mt-2">
                We collect only the information you voluntarily provide when
                submitting a project enquiry: your name, business name, email
                address, contact number, country, requested service, budget
                range, timeline, and project description. If you consent to
                analytics cookies, we also collect aggregated usage and
                campaign attribution metrics.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#161616]">
                3. How We Use Your Information
              </h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                <li>To review and respond to your project enquiry or consultation request.</li>
                <li>To prepare project proposals, estimates, and technical recommendations.</li>
                <li>To measure website performance and advertising effectiveness when you have granted consent.</li>
              </ul>
              <p className="mt-2">
                We do not sell, rent, or trade your personal information to
                third parties.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#161616]">
                4. Legal Framework &amp; Consent
              </h2>
              <p className="mt-2">
                We handle personal data in alignment with the Sri Lanka Personal
                Data Protection Act No. 9 of 2022 (PDPA) and applicable
                international privacy principles such as the GDPR/UK GDPR where
                serving international clients. Analytics and advertising tags
                only activate after you grant consent via our cookie banner.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#161616]">
                5. Data Retention &amp; Your Rights
              </h2>
              <p className="mt-2">
                Enquiry records are retained only as long as necessary to
                communicate with you or fulfil contractual obligations. You may
                request access, correction, or deletion of your personal data at
                any time by emailing{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-[#ed4716] underline"
                >
                  {siteConfig.email}
                </a>
                . For details on cookies, see our{" "}
                <Link href="/cookie-policy" className="text-[#ed4716] underline">
                  Cookie Policy
                </Link>
                .
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  );
}
