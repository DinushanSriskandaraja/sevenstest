import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { Button } from "@/components/ui/Button";

export const metadata = buildMetadata({
  title: "Contact Sevens Solutions | Start Your Website or Software Project",
  description:
    "Discuss your website development, e-commerce, web application, or custom software project with Sevens Solutions in Sri Lanka. Request a consultation or estimate.",
  path: "/contact",
  keywords: [
    "contact website development company Sri Lanka",
    "start software project Sri Lanka",
    "Sevens Solutions contact",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <PageHero
        eyebrow="Start a Project"
        title="Discuss Your Project With Sevens Solutions"
        description="Share your project scope, goals, and timeline. We review new enquiries and respond within one business day."
        breadcrumbs={[{ label: "Contact" }]}
        primaryCtaLabel="Fill Enquiry Form"
        primaryCtaHref="#enquiry-form"
        trackingSource="contact_hero"
      />

      <Section tone="white" id="enquiry-form">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-2xl font-bold text-[#161616]">
                Project Enquiry Form
              </h2>
              <p className="mt-2 text-sm text-[#525252] sm:text-base">
                Tell us what you are planning to build. Required fields are
                marked with <span className="text-[#ed4716]">*</span>.
              </p>

              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-lg border border-[#e5e5e5] bg-[#f7f7f8] p-6">
                <h2 className="text-lg font-bold text-[#161616]">
                  Direct Contact Options
                </h2>
                <p className="mt-2 text-sm text-[#525252]">
                  {siteConfig.responseCommitment}
                </p>

                <dl className="mt-5 space-y-4 border-t border-[#e5e5e5] pt-5 text-sm">
                  <div>
                    <dt className="font-semibold text-[#161616]">
                      Business Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-[#ed4716] hover:underline"
                      >
                        {siteConfig.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#161616]">Phone</dt>
                    <dd className="mt-1">
                      <a
                        href={siteConfig.phoneHref}
                        className="text-[#161616] hover:text-[#ed4716]"
                      >
                        {siteConfig.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#161616]">Location</dt>
                    <dd className="mt-1 text-[#525252]">
                      {siteConfig.country} (Serving Local &amp; International
                      Clients)
                    </dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <Button
                    href={siteConfig.whatsappUrl}
                    external
                    variant="primary"
                    size="md"
                    className="w-full"
                    trackingType="whatsapp"
                    trackingSource="contact_sidebar"
                  >
                    Chat on WhatsApp
                  </Button>
                </div>
              </div>

              <div className="rounded-lg border border-[#e5e5e5] bg-white p-6">
                <h3 className="text-base font-bold text-[#161616]">
                  What Happens Next?
                </h3>
                <ol className="mt-3 space-y-2.5 text-sm text-[#525252]">
                  <li>1. We review your project description and requirements.</li>
                  <li>
                    2. We schedule a short discovery call to clarify scope and
                    integrations.
                  </li>
                  <li>
                    3. You receive a structured proposal with milestones,
                    timeline, and pricing.
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
