"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/site-data";
import type { TestimonialItem } from "@/types/cms";
import { ScaleSection } from "@/components/motion/ScaleSection";
import { BlurFocusReveal } from "@/components/motion/BlurFocusReveal";
import {
  DynamicUnderline,
  WordReveal,
} from "@/components/motion/KineticTypography";
import { cn } from "@/lib/utils";

interface TestimonialsSectionProps {
  testimonials?: TestimonialItem[];
}

export function TestimonialsSection({
  testimonials = TESTIMONIALS,
}: TestimonialsSectionProps) {
  const items = testimonials.length > 0 ? testimonials : TESTIMONIALS;
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
    },
    [
      Autoplay({
        delay: 5200,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <ScaleSection
      id="depoimentos"
      glowColor="cyan"
      className="border-y border-white/[0.07] bg-[#080808] px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header + Controls */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <BlurFocusReveal className="max-w-3xl">
            <span className="font-sora inline-flex items-center gap-2 rounded-full border border-[#FFC400]/30 bg-[#FFC400]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#FFC400]">
              Vozes da Nossa Comunidade
            </span>
            <h2 className="type-section-title mt-5 text-white">
              <WordReveal text="Histórias reais que" />{" "}
              <DynamicUnderline color="gold" delay={0.32}>
                <span className="text-[#FFC400]">emocionam a cada palco</span>
              </DynamicUnderline>
            </h2>
          </BlurFocusReveal>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Depoimento anterior"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all hover:border-[#FFC400] hover:bg-[#FFC400]/10 hover:text-[#FFC400] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Próximo depoimento"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all hover:border-[#00E5FF] hover:bg-[#00E5FF]/10 hover:text-[#00E5FF] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Embla Carousel Viewport */}
        <div
          ref={emblaRef}
          className="mt-12 overflow-hidden"
          aria-roledescription="carousel"
          aria-label="Depoimentos de participantes"
        >
          <div className="-ml-6 flex">
            {items.map((item) => (
              <div
                key={item.id}
                className="min-w-0 flex-[0_0_100%] pl-6 md:flex-[0_0_50%] lg:flex-[0_0_33.3333%]"
              >
                <article className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-3xl p-5 sm:p-7">
                  <div>
                    {/* Rating & Quote Icon */}
                    <div className="mb-6 flex items-center justify-between">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`Avaliação ${item.rating} de 5 estrelas`}
                      >
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-[#FFC400] text-[#FFC400]"
                          />
                        ))}
                      </div>
                      <Quote className="h-7 w-7 text-[#00E5FF]/35" />
                    </div>

                    <p className="font-general text-lg leading-[1.6] text-[#E2E2E2]/90">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  {/* Author Info */}
                  <div className="mt-8 flex items-center gap-4 border-t border-white/[0.08] pt-5">
                    <div className="relative h-13 w-13 shrink-0 overflow-hidden rounded-full border-2 border-[#FFC400]/60">
                      <Image
                        src={item.image}
                        alt={`Foto de ${item.name}`}
                        fill
                        sizes="52px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-sora truncate text-base font-bold text-white">
                        {item.name}
                      </h3>
                      <p className="truncate text-xs font-medium text-[#FFC400]">
                        {item.role}
                      </p>
                      <p className="truncate text-[11px] text-white/55">
                        {item.ageOrContext}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div
          className="mt-8 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Selecionar slide de depoimento"
        >
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selectedIndex === idx}
              aria-label={`Ir para depoimento ${idx + 1}`}
              onClick={() => emblaApi?.scrollTo(idx)}
              className={cn(
                "h-2 rounded-full transition-all duration-300 cursor-pointer",
                selectedIndex === idx
                  ? "w-9 bg-gradient-to-r from-[#FFC400] to-[#00E5FF]"
                  : "w-2 bg-white/25 hover:bg-white/50"
              )}
            />
          ))}
        </div>
      </div>
    </ScaleSection>
  );
}
