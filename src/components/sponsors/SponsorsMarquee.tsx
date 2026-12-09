"use client";

import React from "react";
import { SPONSOR_BRANDS } from "./SponsorLogos";
import { cn } from "@/lib/utils";

/**
 * Faixa de Patrocinadores — Loop Infinito Horizontal
 * - Rolagem automática contínua em GPU (60fps, zero travamentos)
 * - Pausa automaticamente no hover ou focus-within e retoma suavemente
 * - Glow discreto nas cores oficiais (Amarelo, Branco e Azul Neon)
 */
export function SponsorsMarquee() {
  const track = [...SPONSOR_BRANDS, ...SPONSOR_BRANDS];

  return (
    <section
      aria-label="Patrocinadores e Parceiros Institucionais"
      className="relative z-20 border-y border-white/[0.07] bg-[#060606]/95 py-10 sm:py-12"
    >
      {/* Subtle top and bottom stage reflections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFC400]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00E5FF]/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-7 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#FFC400] shadow-[0_0_12px_#FFC400]" />
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E2E2E2]/80">
              Quem acredita e impulsiona a longevidade ativa
            </p>
          </div>
          <p className="text-xs text-white/45">
            Passe o mouse sobre uma marca para pausar
          </p>
        </div>
      </div>

      {/* Marquee Container with edge fade masks */}
      <div className="marquee-wrapper relative w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-20 bg-gradient-to-r from-[#060606] via-[#060606]/90 to-transparent sm:w-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-20 bg-gradient-to-l from-[#060606] via-[#060606]/90 to-transparent sm:w-40"
        />

        <div className="animate-marquee flex items-center gap-5 py-2 sm:gap-7">
          {track.map((sponsor, index) => (
            <div
              key={`${sponsor.id}-${index}`}
              tabIndex={0}
              className={cn(
                "group relative flex h-20 min-w-[235px] shrink-0 items-center justify-center rounded-2xl border border-white/[0.08] bg-[#0D0D0D]/80 px-7 transition-all duration-300",
                sponsor.accent === "gold" &&
                  "hover:border-[#FFC400]/50 hover:bg-[#13110A] hover:shadow-[0_0_28px_rgba(255,196,0,0.2)]",
                sponsor.accent === "cyan" &&
                  "hover:border-[#00E5FF]/50 hover:bg-[#091216] hover:shadow-[0_0_28px_rgba(0,229,255,0.2)]",
                sponsor.accent === "white" &&
                  "hover:border-white/35 hover:bg-[#141414] hover:shadow-[0_0_26px_rgba(255,255,255,0.14)]"
              )}
            >
              <div className="opacity-85 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100">
                {sponsor.renderLogo()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
