"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-[#edf1f7] bg-white text-[#526075]">
      <Container className="py-12 sm:py-14">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <Link href="/" aria-label="Sevens Solutions Home">
            <BrandLogo />
          </Link>

          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-[#4361ee]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/website-development"
                  className="transition-colors hover:text-[#4361ee]"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/industries"
                  className="transition-colors hover:text-[#4361ee]"
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="transition-colors hover:text-[#4361ee]"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[#4361ee]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="transition-colors hover:text-[#4361ee]"
                >
                  Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-[#4361ee]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            {siteConfig.social.linkedin ? (
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#e7ecf3] bg-[#f7f9fc] text-xs font-semibold text-[#0b1221] transition-colors hover:border-[#4361ee] hover:text-[#4361ee]"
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
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#e7ecf3] bg-[#f7f9fc] text-xs font-semibold text-[#0b1221] transition-colors hover:border-[#4361ee] hover:text-[#4361ee]"
              >
                f
              </a>
            ) : null}
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("footer")}
              aria-label="WhatsApp"
              className="flex h-8 px-3 items-center justify-center rounded-lg border border-[#e7ecf3] bg-[#f7f9fc] text-xs font-medium text-[#0b1221] transition-colors hover:border-[#4361ee] hover:text-[#4361ee]"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#edf1f7] pt-6 text-xs text-[#7c899d] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </span>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-[#0b1221]"
            >
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.phoneHref}
              onClick={() => trackPhoneClick("footer")}
              className="hover:text-[#0b1221]"
            >
              {siteConfig.phone}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#0b1221]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#0b1221]">
              Terms
            </Link>
            <Link href="/cookie-policy" className="hover:text-[#0b1221]">
              Cookies
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
