import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { ManageConsentButton } from "@/components/layout/ManageConsentButton";

export const metadata = buildMetadata({
  title: "Cookie Policy | Sevens Solutions",
  description:
    "Learn how Sevens Solutions uses essential storage and optional analytics or advertising cookies, and how to manage your consent.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Cookie Policy", path: "/cookie-policy" },
        ])}
      />

      <PageHero
        eyebrow="Legal & Privacy"
        title="Cookie Policy"
        description="Details on essential storage and optional analytics and advertising cookies used on this website."
        breadcrumbs={[{ label: "Cookie Policy" }]}
        showWhatsApp={false}
      />

      <Section tone="white">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-[#525252] sm:text-base">
            <p className="text-xs text-[#737373]">Last updated: December 2026</p>

            <section>
              <h2 className="text-xl font-bold text-[#161616]">
                1. Essential Storage
              </h2>
              <p className="mt-2">
                We store your cookie preference choice locally in your browser so
                the site remembers whether you accepted or declined optional
                tracking. This does not require tracking consent.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#161616]">
                2. Optional Analytics &amp; Advertising Cookies
              </h2>
              <p className="mt-2">
                Only when you choose &ldquo;Accept Analytics&rdquo;, we load
                Google Analytics 4, Google Ads conversion tracking, and Meta
                Pixel (where configured) to understand which pages and campaigns
                help visitors reach out to us.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#161616]">
                3. Managing Your Preferences
              </h2>
              <p className="mt-2">
                You can change or withdraw your consent at any time using the
                button below:
              </p>
              <div className="mt-4">
                <ManageConsentButton />
              </div>
            </section>
          </div>
        </Container>
      </Section>
    </>
  );
}
