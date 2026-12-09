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
    <section className="relative overflow-hidden border-b border-[#edf1f7] bg-gradient-to-b from-[#f7f9fc] via-white to-white py-16 text-[#0b1221] sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="animate-subtle-pulse pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#4361ee]/[0.07] blur-3xl"
      />

      <Container className="relative">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}

        <div className="max-w-3xl">
          <span className="animate-fade-up mb-4 inline-flex items-center gap-2 rounded-full border border-[#e3e9f5] bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4361ee] shadow-2xs">
            {eyebrow}
          </span>
          <h1 className="animate-fade-up-delay-1 text-3xl font-bold tracking-[-0.03em] text-[#0b1221] sm:text-4xl lg:text-[3rem] lg:leading-[1.1]">
            {title}
          </h1>
          <p className="animate-fade-up-delay-2 mt-5 text-base leading-relaxed text-[#526075] sm:text-lg">
            {description}
          </p>

          <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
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
              <Button
                href={secondaryCtaHref}
                variant="outline-dark"
                size="lg"
              >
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
