import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "We align on your business goals, users, and project scope.",
  },
  {
    number: "02",
    title: "Planning",
    description: "Clear sitemap, milestones, and fixed-scope pricing.",
  },
  {
    number: "03",
    title: "UI/UX Design",
    description: "Clean, conversion-focused layouts tailored to your brand.",
  },
  {
    number: "04",
    title: "Development",
    description: "Fast, accessible, SEO-ready code built with modern tools.",
  },
  {
    number: "05",
    title: "Testing & QA",
    description: "Thorough checks across mobile, speed, and security.",
  },
  {
    number: "06",
    title: "Launch",
    description: "Smooth deployment with analytics and search indexing.",
  },
  {
    number: "07",
    title: "Support",
    description: "Ongoing maintenance, updates, and priority engineering.",
  },
];

export function ProcessSteps({
  tone = "dark",
}: {
  tone?: "white" | "subtle" | "dark";
}) {
  const isDark = tone === "dark";
  const bgClass =
    tone === "white"
      ? "bg-page text-ink"
      : tone === "dark"
        ? "bg-forest text-on-dark"
        : "bg-alt text-ink";

  return (
    <section className={`${bgClass} py-20 sm:py-24`} id="process">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="How We Work"
            title="Seven clear steps, from idea to launch."
            description="A structured, transparent delivery process built around clear milestones."
            dark={isDark}
          />
        </Reveal>

        <ol className="mt-14 grid gap-8 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
          {steps.map((step, idx) => (
            <Reveal key={step.number} delayMs={idx * 55}>
              <li className="h-full border-t border-current/15 pt-5">
                <span className="font-mono text-xs font-semibold text-accent">
                  {step.number}
                </span>
                <h3
                  className={`mt-3 text-base font-semibold tracking-tight ${isDark ? "text-on-dark" : "text-ink"
                    }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-2 text-xs leading-relaxed sm:text-sm ${isDark ? "text-on-dark-muted" : "text-body"
                    }`}
                >
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
