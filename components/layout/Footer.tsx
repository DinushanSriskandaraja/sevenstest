"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {
  trackPhoneClick,
  trackSocialClick,
  trackWhatsAppClick,
} from "@/lib/analytics";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-white/10 bg-ink text-on-dark-subtle">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" aria-label="Sevens Solutions Home">
              <BrandLogo dark />
            </Link>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-on-dark-subtle">
              {siteConfig.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/website-development"
                  className="transition-colors hover:text-white"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="transition-colors hover:text-white"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link
                  href="/website-development"
                  className="transition-colors hover:text-white"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  href="/ecommerce-development"
                  className="transition-colors hover:text-white"
                >
                  E-commerce Development
                </Link>
              </li>
              <li>
                <Link
                  href="/web-application-development"
                  className="transition-colors hover:text-white"
                >
                  Web Applications
                </Link>
              </li>
              <li>
                <Link
                  href="/custom-software-development"
                  className="transition-colors hover:text-white"
                >
                  Custom Software
                </Link>
              </li>
              <li>
                <Link
                  href="/mobile-app-development"
                  className="transition-colors hover:text-white"
                >
                  Mobile Apps
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Get in Touch
            </h3>
            <div className="mt-4 space-y-2.5 text-xs sm:text-sm">
              <p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-on-dark transition-colors hover:text-accent"
                >
                  {siteConfig.email}
                </a>
              </p>
              <p>
                <a
                  href={siteConfig.phoneHref}
                  onClick={() => trackPhoneClick("footer")}
                  className="transition-colors hover:text-on-dark"
                >
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("footer")}
                  className="font-medium text-accent hover:underline"
                >
                  WhatsApp Enquiry
                </a>
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2">
              {siteConfig.social.linkedin ? (
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  onClick={() => trackSocialClick("linkedin", "footer")}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-xs font-medium text-on-dark transition-colors hover:border-accent hover:text-accent"
                >
                  in
                </a>
              ) : null}
              {siteConfig.social.facebook ? (
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  onClick={() => trackSocialClick("facebook", "footer")}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-xs font-medium text-on-dark transition-colors hover:border-accent hover:text-accent"
                >
                  f
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-on-dark-subtle sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="hover:text-white">
              Cookie Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
