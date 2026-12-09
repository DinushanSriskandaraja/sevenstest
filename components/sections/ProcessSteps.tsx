import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

const phases = [
  {
    number: "1",
    title: "Discover",
    description: "Understand your goals, audience, and operational needs.",
    icon: (
      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
  },
  {
    number: "2",
    title: "Plan & Design",
    description: "Define architecture, UI/UX flows, and clear milestones.",
    icon: (
      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    number: "3",
    title: "Develop & QA",
    description: "Build with clean code, security checks, and responsive testing.",
    icon: (
      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    number: "4",
    title: "Launch & Support",
    description: "Deploy with SEO, analytics, and ongoing maintenance.",
    icon: (
      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      </svg>
    ),
  },
];

const fullSevenSteps = [
  "1. Discovery & Consultation",
  "2. Planning & Requirements",
  "3. UI/UX Design",
  "4. Development",
  "5. Testing & QA",
  "6. Deployment & Launch",
  "7. Maintenance & Support",
];

export function ProcessSteps({
  tone = "white",
}: {
  tone?: "white" | "subtle" | "dark";
}) {
  return (
    <Section tone={tone} id="process">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <SectionHeader
              eyebrow="Our Process"
              title="A Simple Process. Big Results."
              description="A streamlined 7-stage approach—from discovery and UI/UX design to QA, launch, and post-launch support."
            />
            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4361ee]"
            >
              <span>Start Discovery</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[12%] right-[12%] top-7 hidden h-[1px] bg-gradient-to-r from-[#dce4f4] via-[#4361ee]/40 to-[#dce4f4] lg:block"
              />
              {phases.map((step, idx) => (
                <Reveal key={step.number} delayMs={idx * 70}>
                  <div className="group relative flex flex-col items-center text-center">
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#e3e9f5] bg-[#eef2ff] text-[#4361ee] shadow-2xs ring-4 ring-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:bg-[#4361ee] group-hover:text-white group-hover:shadow-[0_12px_28px_rgba(67,97,238,0.24)]">
                      {step.icon}
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-[#0b1221]">
                      {step.number}. {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#526075]">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delayMs={180}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2 border-t border-[#edf1f7] pt-5">
                {fullSevenSteps.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-[#f7f9fc] px-3 py-1 text-[11px] font-medium text-[#526075] border border-[#edf1f7]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
