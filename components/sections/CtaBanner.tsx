import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

interface CtaBannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  trackingSource?: string;
}

export function CtaBanner({
  title = "Ready to build something great?",
  description = "Tell us about your project. We reply within one business day.",
  primaryLabel = "Contact Us",
  primaryHref = "/contact",
  trackingSource = "cta_banner",
}: CtaBannerProps) {
  return (
    <section className="bg-white pb-24 pt-8 sm:pb-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0b1221] px-8 py-16 text-center text-white sm:px-16 sm:py-20">
            <div
              aria-hidden="true"
              className="animate-glow-drift pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-[#4361ee]/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-[#2563eb]/20 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                {description}
              </p>
              <div className="mt-10 flex justify-center">
                <Button
                  href={primaryHref}
                  variant="outline-light"
                  size="lg"
                  trackingType="consultation"
                  trackingSource={trackingSource}
                >
                  <span>{primaryLabel}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
