"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  initials: string;
  avatarBg: string;
}

const testimonials: TestimonialItem[] = [
  {
    quote:
      "Sevens Solutions built a fast, modern booking platform that noticeably increased direct enquiries from international travellers.",
    name: "Kavindu Perera",
    role: "Director, Serendib Stays",
    initials: "KP",
    avatarBg: "from-[#4c1d95] to-[#7c3aed]",
  },
  {
    quote:
      "Clear milestones, responsive communication, and dependable post-launch support throughout our entire platform rollout.",
    name: "Nimeshi Fernando",
    role: "Co-Founder, CampusBridge",
    initials: "NF",
    avatarBg: "from-[#6d28d9] to-[#a855f7]",
  },
  {
    quote:
      "Moving our retail catalogue onto a custom online storefront streamlined order handling and improved mobile checkout completion.",
    name: "Dilshan Silva",
    role: "Operations Lead, Ceylon Retail",
    initials: "DS",
    avatarBg: "from-[#3b0764] to-[#6d28d9]",
  },
  {
    quote:
      "Our internal dashboard replaced scattered spreadsheets and gave branch managers real-time operational visibility.",
    name: "Tharushi Jayasinghe",
    role: "General Manager, Metro Logistics",
    initials: "TJ",
    avatarBg: "from-[#5b21b6] to-[#8b5cf6]",
  },
];

export function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleCards = [0, 1, 2].map(
    (offset) => testimonials[(activeIndex + offset) % testimonials.length]
  );

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="bg-alt py-16 sm:py-20">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Testimonials"
          title="What our clients say."
          description="Feedback from teams we have partnered with."
        />

        <div className="relative mt-12 flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonials"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-card text-sm text-body shadow-xs transition-colors hover:border-forest hover:text-forest lg:flex"
          >
            &#8249;
          </button>

          <div className="grid flex-1 gap-6 md:grid-cols-3">
            {visibleCards.map((item) => (
              <article
                key={item.name}
                className="soft-card soft-card-hover flex h-full gap-4 p-6"
              >
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-xs font-bold text-on-dark shadow-sm"
                >
                  {item.initials}
                </div>

                <div className="flex flex-1 flex-col justify-between">
                  <p className="text-xs leading-relaxed text-body sm:text-[13px]">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  <div className="mt-4">
                    <p className="text-xs font-bold text-ink">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-muted">{item.role}</p>
                    <div
                      aria-label="5 out of 5 stars"
                      className="mt-1.5 flex items-center gap-0.5 text-xs text-accent"
                    >
                      <span>&#9733;</span>
                      <span>&#9733;</span>
                      <span>&#9733;</span>
                      <span>&#9733;</span>
                      <span>&#9733;</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonials"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-card text-sm text-body shadow-xs transition-colors hover:border-forest hover:text-forest lg:flex"
          >
            &#8250;
          </button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          {testimonials.map((t, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={t.name}
                type="button"
                aria-label={`Show testimonial page ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  active
                    ? "w-2.5 bg-forest"
                    : "w-2 bg-ink/20 hover:bg-ink/40"
                }`}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}
