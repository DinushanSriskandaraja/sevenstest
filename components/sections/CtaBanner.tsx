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
  title = "Have a project in mind?",
  description = "Tell us a little about your goals and timeline. We reply within one business day.",
  primaryLabel = "Start a project",
  primaryHref = "/contact",
  trackingSource = "cta_banner",
}: CtaBannerProps) {
  return (
    <section className="bg-page py-14 sm:py-20">
      <Container>
        <div className="mx-auto max-w-5xl rounded-3xl bg-accent px-6 py-12 text-center shadow-sm sm:px-12 sm:py-16">
          <h2 className="text-2xl font-bold tracking-[-0.025em] text-on-accent sm:text-3xl lg:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-on-accent/85 sm:text-base">
            {description}
          </p>
          <div className="mt-7 flex justify-center">
            <Button
              href={primaryHref}
              variant="primary"
              size="lg"
              trackingType="consultation"
              trackingSource={trackingSource}
            >
              <span>{primaryLabel}</span>
              <span aria-hidden="true">&rarr;</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
