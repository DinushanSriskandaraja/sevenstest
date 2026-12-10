"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#edf1f7] bg-white/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[#0b1221] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Container>
        <nav
          ref={navRef}
          aria-label="Primary Navigation"
          className="flex h-[72px] items-center justify-between gap-6"
        >
          <Link href="/" aria-label="Sevens Solutions Home">
            <BrandLogo />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            <li>
              <Link
                href="/"
                className={`relative px-3.5 py-2 text-sm transition-colors ${
                  pathname === "/"
                    ? "font-semibold text-[#0b1221] after:absolute after:inset-x-3.5 after:bottom-0 after:h-[2px] after:rounded-full after:bg-[#2563eb]"
                    : "text-[#4b5870] hover:text-[#2563eb]"
                }`}
              >
                Home
              </Link>
            </li>
            {primaryNav.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === item.label;
              const isActive =
                pathname === item.href ||
                item.children?.some((c) => pathname === c.href);

              if (!hasChildren) {
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={`px-3.5 py-2 text-sm transition-colors ${
                        isActive
                          ? "font-semibold text-[#4361ee]"
                          : "text-[#526075] hover:text-[#0b1221]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenDropdown(isOpen ? null : item.label)
                    }
                    className={`inline-flex items-center gap-1 px-3.5 py-2 text-sm transition-colors ${
                      isActive
                        ? "font-semibold text-[#4361ee]"
                        : "text-[#526075] hover:text-[#0b1221]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <svg
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>

                  {isOpen ? (
                    <div className="animate-dropdown absolute left-0 top-full w-76 pt-2">
                      <div className="rounded-2xl border border-[#edf1f7] bg-white/95 p-2 shadow-[0_16px_40px_rgba(11,18,33,0.08)] backdrop-blur-md">
                        {item.children?.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`block rounded-xl px-3.5 py-2.5 transition-colors duration-150 hover:bg-[#f7f9fc] ${
                              pathname === child.href ? "bg-[#eef2ff]" : ""
                            }`}
                          >
                            <div className="text-sm font-medium text-[#0b1221]">
                              {child.label}
                            </div>
                            <div className="mt-0.5 text-xs text-[#7c899d]">
                              {child.description}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <Button
              href="/contact"
              variant="secondary"
              size="sm"
              trackingType="consultation"
              trackingSource="navbar"
            >
              <span>Get a Free Quote</span>
              <span aria-hidden="true">&rarr;</span>
            </Button>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-[#e7ecf3] p-2 text-[#0b1221] lg:hidden"
          >
            {mobileOpen ? (
              <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </nav>

        {mobileOpen ? (
          <div
            id="mobile-navigation"
            className="border-t border-[#edf1f7] py-4 lg:hidden"
          >
            <ul className="space-y-1.5">
              <li>
                <Link
                  href="/"
                  className={`block rounded-xl px-3 py-2 text-sm ${
                    pathname === "/"
                      ? "bg-[#eef2ff] font-medium text-[#4361ee]"
                      : "text-[#0b1221] hover:bg-[#f7f9fc]"
                  }`}
                >
                  Home
                </Link>
              </li>
              {primaryNav.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <div className="py-1">
                      <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7c899d]">
                        {item.label}
                      </div>
                      <ul className="space-y-0.5 pl-2">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className={`block rounded-xl px-3 py-2 text-sm ${
                                pathname === child.href
                                  ? "bg-[#eef2ff] font-medium text-[#4361ee]"
                                  : "text-[#0b1221] hover:bg-[#f7f9fc]"
                              }`}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={`block rounded-xl px-3 py-2 text-sm ${
                        pathname === item.href
                          ? "bg-[#eef2ff] font-medium text-[#4361ee]"
                          : "text-[#0b1221] hover:bg-[#f7f9fc]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-[#edf1f7] pt-4">
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="w-full"
                trackingType="consultation"
                trackingSource="mobile_navbar"
              >
                <span>Get in Touch</span>
                <span aria-hidden="true">&rarr;</span>
              </Button>
            </div>
          </div>
        ) : null}
      </Container>
    </header>
  );
}
