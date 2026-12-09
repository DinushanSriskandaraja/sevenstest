import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/lib/site-config";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  showWhatsApp?: boolean;
  trackingSource?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  primaryCtaLabel = "Discuss Your Project",
  primaryCtaHref = "/contact",
  secondaryCtaLabel,
  secondaryCtaHref,
  showWhatsApp = true,
  trackingSource = "page_hero",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-white pb-20 pt-16 sm:pb-24 sm:pt-20 lg:pb-32 lg:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-[#f5f7fc] to-transparent"
      />

      <Container className="relative">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}

        <div className="mt-6 max-w-3xl">
          <p className="animate-fade-up text-xs font-medium tracking-wide text-[#4361ee]">
            {eyebrow}
          </p>
          <h1 className="animate-fade-up-delay-1 mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#0b1221] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {title}
          </h1>
          <p className="animate-fade-up-delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-[#5b6779]">
            {description}
          </p>

          <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap items-center gap-3">
            <Button
              href={primaryCtaHref}
              variant="primary"
              size="lg"
              trackingType="consultation"
              trackingSource={trackingSource}
            >
              <span>{primaryCtaLabel}</span>
              <span aria-hidden="true">&rarr;</span>
            </Button>

            {secondaryCtaLabel && secondaryCtaHref ? (
              <Button href={secondaryCtaHref} variant="ghost" size="lg">
                {secondaryCtaLabel}
              </Button>
            ) : showWhatsApp ? (
              <Button
                href={siteConfig.whatsappUrl}
                external
                variant="ghost"
                size="lg"
                trackingType="whatsapp"
                trackingSource={trackingSource}
              >
                Chat on WhatsApp
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
