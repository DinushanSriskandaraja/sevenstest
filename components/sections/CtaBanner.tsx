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
  title = "Ready to Build Something Great?",
  description = "Get in touch with our team and let's bring your ideas to life.",
  primaryLabel = "Contact Us",
  primaryHref = "/contact",
  trackingSource = "cta_banner",
}: CtaBannerProps) {
  return (
    <section className="bg-white py-12 sm:py-16">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#070d1c] px-8 py-12 text-white shadow-[0_24px_60px_rgba(11,18,33,0.18)] sm:px-14 sm:py-14">
            {/* Deep indigo/blue abstract wave glow matching reference */}
            <div
              aria-hidden="true"
              className="animate-glow-drift pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full bg-[#4361ee]/35 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="animate-subtle-pulse pointer-events-none absolute -bottom-28 right-1/4 h-72 w-96 rounded-full bg-[#2563eb]/25 blur-3xl"
            />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8ea4ff]">
                  Let&apos;s Talk
                </p>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.15rem]">
                  {title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {description}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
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
