"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_PHOTOS } from "@/data/site-data";
import type { GalleryPhotoItem } from "@/types/cms";
import { ScaleSection } from "@/components/motion/ScaleSection";
import { BlurFocusReveal } from "@/components/motion/BlurFocusReveal";
import {
  HighlightSweep,
  WordReveal,
} from "@/components/motion/KineticTypography";
import { cn } from "@/lib/utils";

interface GallerySectionProps {
  photos?: GalleryPhotoItem[];
}

export function GallerySection({ photos = GALLERY_PHOTOS }: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const items = photos.length > 0 ? photos : GALLERY_PHOTOS;

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, handleNext, handlePrev]);

  const activePhoto = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <ScaleSection
      id="galeria"
      glowColor="gold"
      className="bg-[#000000] px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <BlurFocusReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="font-sora inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#00E5FF]">
              Galeria de Momentos
            </span>
            <h2 className="type-section-title mt-5 text-white">
              <WordReveal text="Sorrisos, abraços e a" />{" "}
              <HighlightSweep accent="gold" delay={0.28}>
                <span className="text-[#FFC400]">beleza de estar vivo</span>
              </HighlightSweep>
            </h2>
          </div>

          <p className="type-body-lg max-w-md text-[#E2E2E2]/80">
            Registros autênticos de inclusão, celebração e encontro entre
            gerações. Clique em qualquer foto para ampliar.
          </p>
        </BlurFocusReveal>

        {/* Responsive Masonry Layout */}
        <div className="mt-14 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {items.map((photo, index) => (
            <BlurFocusReveal
              key={photo.id}
              delay={index * 0.06}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Ampliar foto: ${photo.caption}`}
                className="photo-surface group relative block w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0D0D0D] text-left transition-all duration-500 hover:border-[#FFC400]/50 hover:shadow-[0_24px_60px_-20px_rgba(255,196,0,0.28)] cursor-pointer"
              >
                <div
                  className={cn(
                    "relative w-full overflow-hidden",
                    photo.aspect === "portrait" && "aspect-[3/4]",
                    photo.aspect === "landscape" && "aspect-[16/10]",
                    photo.aspect === "square" && "aspect-square"
                  )}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                  {/* Category badge + Expand icon */}
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFC400] backdrop-blur-md">
                      {photo.category}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-hover:border-[#00E5FF] group-hover:text-[#00E5FF]">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Caption */}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-sm font-semibold leading-snug text-white transition-transform duration-300 group-hover:-translate-y-1 sm:text-base">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            </BlurFocusReveal>
          ))}
        </div>
      </div>

      {/* Accessible Keyboard Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/92 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="photo-surface relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#080808] shadow-[0_0_80px_rgba(255,196,0,0.2)]"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Fechar visualização ampliada"
                className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white transition-colors hover:border-[#FFC400] hover:text-[#FFC400] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[4/3] w-full bg-black sm:aspect-[16/10]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#0B0B0B] px-5 py-4 sm:px-7">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFC400]">
                    {activePhoto.category}
                  </span>
                  <p className="mt-0.5 text-sm font-medium text-white sm:text-base">
                    {activePhoto.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Foto anterior"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Próxima foto"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ScaleSection>
  );
}
