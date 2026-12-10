import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface CtaBannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  trackingSource?: string;
}

export function CtaBanner({
  title = "Let's build something great together.",
  description = "Get a free consultation and take the first step towards stronger online growth.",
  primaryLabel = "Get a Free Quote",
  primaryHref = "/contact",
  trackingSource = "cta_banner",
}: CtaBannerProps) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-r from-[#0b1221] via-[#172554] to-[#1e3a8a] px-8 py-12 text-white shadow-[0_24px_60px_-15px_rgba(11,18,33,0.3)] sm:px-14 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full bg-[#3b82f6]/25 blur-3xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-blue-100">
                Ready to get started?
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.15rem]">
                {title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-blue-100/80 sm:text-base">
                {description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-5">
              {/* Subtle curved arrow pointing to CTA button */}
              <svg
                aria-hidden="true"
                className="hidden h-10 w-16 text-blue-200/75 lg:block"
                viewBox="0 0 72 44"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 36 C 22 14, 44 12, 64 16" />
                <path d="M56 10 L 65 16 L 57 23" />
              </svg>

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
      </Container>
    </section>
  );
}
