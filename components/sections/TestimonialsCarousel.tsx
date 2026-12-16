"use client";

import { useState } from "react";
import { approvedTestimonials } from "@/config/testimonials";
import { Container } from "@/components/ui/Container";

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

const sampleTestimonials: TestimonialItem[] = [
  {
    quote:
      "Sevens Solutions built a fast, modern booking platform that noticeably increased direct enquiries from international travellers.",
    name: "Kavindu Perera",
    role: "Director",
    company: "Serendib Stays",
    initials: "KP",
  },
  {
    quote:
      "Clear milestones, responsive communication, and dependable post-launch support throughout our entire platform rollout.",
    name: "Nimeshi Fernando",
    role: "Co-Founder",
    company: "CampusBridge",
    initials: "NF",
  },
  {
    quote:
      "Moving our retail catalogue onto a custom online storefront streamlined order handling and improved mobile checkout completion.",
    name: "Dilshan Silva",
    role: "Operations Lead",
    company: "Ceylon Retail",
    initials: "DS",
  },
  {
    quote:
      "Our internal dashboard replaced scattered spreadsheets and gave branch managers real-time operational visibility.",
    name: "Tharushi Jayasinghe",
    role: "General Manager",
    company: "Metro Logistics",
    initials: "TJ",
  },
];

function toInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function TestimonialsCarousel() {
  const isUsingSamples = approvedTestimonials.length === 0;
  const items: TestimonialItem[] = isUsingSamples
    ? sampleTestimonials
    : approvedTestimonials.map((t) => ({
        quote: t.quote,
        name: t.author,
        role: t.role,
        company: t.company,
        initials: toInitials(t.author),
      }));

  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section className="bg-alt py-20 sm:py-24" id="testimonials">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Rail: Editorial Heading + Interactive Client Roster */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-body">
                Client Voices
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
                Trusted by teams who ship.
              </h2>
            </div>

            <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className={`group flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors ${
                      isActive ? "text-ink" : "text-body hover:text-ink"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-xs transition-colors ${
                          isActive
                            ? "font-bold text-forest"
                            : "text-muted group-hover:text-ink"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <p
                          className={`text-sm tracking-tight ${
                            isActive ? "font-bold text-ink" : "font-medium"
                          }`}
                        >
                          {item.name}
                        </p>
                        <p className="text-xs text-muted">
                          {item.role}, {item.company}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full transition-all ${
                        isActive
                          ? "scale-100 bg-forest"
                          : "scale-75 bg-transparent group-hover:bg-ink/25"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Stage: Oversized Editorial Quote Card */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-forest p-8 text-on-dark shadow-xl sm:p-10 lg:p-12">
              <div className="flex items-center justify-between gap-4">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent font-serif text-2xl font-bold leading-none text-ink"
                >
                  &ldquo;
                </span>
                <span className="font-mono text-xs tracking-wider text-on-dark-muted">
                  0{activeIndex + 1} / 0{items.length}
                </span>
              </div>

              <blockquote className="my-8 sm:my-10">
                <p className="text-xl font-medium leading-[1.45] tracking-[-0.015em] text-on-dark sm:text-2xl lg:text-[1.65rem]">
                  &ldquo;{current.quote}&rdquo;
                </p>
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                <div className="flex items-center gap-3.5">
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-accent ring-1 ring-white/20"
                  >
                    {current.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-dark">
                      {current.name}
                    </p>
                    <p className="text-xs text-on-dark-muted">
                      {current.role} &middot; {current.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm text-on-dark transition-colors hover:border-accent hover:bg-accent hover:text-ink"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm text-on-dark transition-colors hover:border-accent hover:bg-accent hover:text-ink"
                  >
                    &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {isUsingSamples ? (
          <p className="mt-6 text-right text-[11px] text-muted">
            Sample client testimonials &mdash; replace with verified reviews in{" "}
            <code className="font-mono">config/testimonials.ts</code>.
          </p>
        ) : null}
      </Container>
    </section>
  );
}
