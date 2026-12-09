import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata = buildMetadata({
  title: "About Sevens Solutions | Software Development Company Sri Lanka",
  description:
    "Learn about Sevens Solutions—a Sri Lanka-based software development company focused on reliable websites, web applications, and custom business software.",
  path: "/about",
  keywords: [
    "Sevens Solutions",
    "software development company Sri Lanka",
    "website development company Sri Lanka",
  ],
});

const values = [
  {
    title: "Clarity Over Jargon",
    description:
      "We explain technical trade-offs, timelines, and costs in plain language so business owners can make informed decisions.",
  },
  {
    title: "Built for Real Operations",
    description:
      "Software is only useful if your team and customers actually use it. We design around practical workflows, not decorative complexity.",
  },
  {
    title: "Security & Quality by Default",
    description:
      "Input validation, HTTPS, clean data handling, and accessibility checks are part of every build—never an optional add-on.",
  },
  {
    title: "Long-Term Maintainability",
    description:
      "We write modular, well-structured code so your platform remains easy to extend and support years after launch.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      <PageHero
        eyebrow="About Sevens Solutions"
        title="We Build Digital Solutions That Move Businesses Forward"
        description="Sevens Solutions is a Sri Lankan software development partner helping businesses, startups, and organisations build dependable websites, web applications, and custom business systems."
        breadcrumbs={[{ label: "About Us" }]}
        trackingSource="about_hero"
      />

      <Section tone="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <SectionHeader
                eyebrow="Who We Are"
                title="Practical Engineering for Local and International Businesses"
              />
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#526075]">
                <p>
                  Businesses today rely on their digital presence for two
                  critical outcomes: earning customer trust and running daily
                  operations efficiently. Too often, companies are forced to
                  choose between generic templates that fail to convert and
                  over-engineered software that is difficult to maintain.
                </p>
                <p>
                  Sevens Solutions bridges that gap. We combine clean UI/UX
                  design, solid software architecture, and technical SEO to
                  deliver websites, online stores, and custom management tools
                  tailored to your exact business requirements.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={100} className="space-y-5 lg:col-span-6">
              <div className="soft-card p-6 sm:p-7">
                <h2 className="text-base font-semibold text-[#0b1221]">
                  Our Mission
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#526075] sm:text-base">
                  To help businesses establish a stronger digital presence,
                  improve customer experiences, and streamline operations through
                  professionally engineered websites and custom software.
                </p>
              </div>
              <div className="soft-card p-6 sm:p-7">
                <h2 className="text-base font-semibold text-[#0b1221]">
                  Our Vision
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#526075] sm:text-base">
                  To be a trusted long-term technology partner for Sri Lankan
                  and international organisations seeking dependable, transparent
                  software delivery.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="subtle">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Our Values"
              title="How We Collaborate With Clients"
              description="Every engagement is built on straightforward communication, realistic commitments, and accountable delivery."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {values.map((val, idx) => (
              <Reveal key={val.title} delayMs={idx * 70}>
                <div className="soft-card soft-card-hover h-full p-6">
                  <h3 className="text-base font-semibold text-[#0b1221]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526075]">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Ready to Work Together?"
        description="Tell us about your business goals and we will outline a practical path forward."
        trackingSource="about_cta"
      />
    </>
  );
}
