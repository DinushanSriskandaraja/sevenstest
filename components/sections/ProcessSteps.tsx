import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { title: "Discovery", description: "Goals, users, and constraints." },
  { title: "Planning", description: "Scope, stack, and milestones." },
  { title: "UI/UX Design", description: "Clear, mobile-first interfaces." },
  { title: "Development", description: "Modular, secure, SEO-ready code." },
  { title: "Testing & QA", description: "Devices, forms, speed, access." },
  { title: "Launch", description: "DNS, SSL, analytics, sitemap." },
  { title: "Support", description: "Updates, backups, improvements." },
];

export function ProcessSteps({
  tone = "white",
}: {
  tone?: "white" | "subtle" | "dark";
}) {
  return (
    <Section tone={tone} id="process">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Our process"
            title="Seven clear steps, from idea to launch."
            description="A transparent delivery process, so you always know what happens next."
          />
        </Reveal>

        <ol className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-7 lg:gap-x-6">
          {steps.map((step, idx) => (
            <Reveal key={step.title} delayMs={idx * 60}>
              <li className="group border-t border-[#e6ebf3] pt-5">
                <span className="text-xs font-medium tabular-nums text-[#4361ee]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[15px] font-semibold text-[#0b1221]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6b7789]">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
