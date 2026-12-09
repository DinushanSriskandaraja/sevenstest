import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqSection({
  eyebrow = "Frequently Asked Questions",
  title = "Common Questions Before Starting a Project",
  description,
  faqs,
  tone = "subtle",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  faqs: FaqItem[];
  tone?: "white" | "subtle";
}) {
  return (
    <Section tone={tone} id="faqs">
      <JsonLd data={faqSchema(faqs)} />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeader
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-8">
            <div className="soft-card divide-y divide-[#edf1f7] px-6 sm:px-8">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-[#0b1221] transition-colors hover:text-[#4361ee]">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eef2ff] font-mono text-base text-[#4361ee] transition-transform duration-300 ease-out group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-[#526075] sm:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
