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
    <section className="border-b border-line bg-theme-bg pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
      <Container>
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}

        <div className="mt-6 max-w-3xl">
          <div className="animate-fade-up inline-flex items-center rounded-full bg-theme-pill px-3.5 py-1.5 text-xs font-medium text-forest">
            <span>{eyebrow}</span>
          </div>
          <h1 className="animate-fade-up-delay-1 mt-5 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl lg:leading-[1.08]">
            {title}
          </h1>
          <p className="animate-fade-up-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
            {description}
          </p>

          <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap items-center gap-3">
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
              <Button href={secondaryCtaHref} variant="outline-dark" size="lg">
                {secondaryCtaLabel}
              </Button>
            ) : showWhatsApp ? (
              <Button
                href={siteConfig.whatsappUrl}
                external
                variant="outline-dark"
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
