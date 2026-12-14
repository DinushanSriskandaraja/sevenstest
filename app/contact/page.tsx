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
              <h2 className="text-2xl font-bold text-ink">
                Project Enquiry Form
              </h2>
              <p className="mt-2 text-sm text-body sm:text-base">
                Tell us what you are planning to build. Required fields are
                marked with <span className="text-forest">*</span>.
              </p>

              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-lg border border-line bg-page p-6">
                <h2 className="text-lg font-bold text-ink">
                  Direct Contact Options
                </h2>
                <p className="mt-2 text-sm text-body">
                  {siteConfig.responseCommitment}
                </p>

                <dl className="mt-5 space-y-4 border-t border-line pt-5 text-sm">
                  <div>
                    <dt className="font-semibold text-ink">
                      Business Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-forest hover:underline"
                      >
                        {siteConfig.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">Phone</dt>
                    <dd className="mt-1">
                      <a
                        href={siteConfig.phoneHref}
                        className="text-ink hover:text-forest"
                      >
                        {siteConfig.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">Location</dt>
                    <dd className="mt-1 text-body">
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

              <div className="rounded-lg border border-line bg-white p-6">
                <h3 className="text-base font-bold text-ink">
                  What Happens Next?
                </h3>
                <ol className="mt-3 space-y-2.5 text-sm text-body">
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
