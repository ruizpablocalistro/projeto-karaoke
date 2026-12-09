"use client";

import React from "react";
import { SPONSOR_BRANDS } from "./SponsorLogos";
import type { SponsorItem } from "@/types/cms";
import { cn } from "@/lib/utils";

interface SponsorsMarqueeProps {
  sponsors?: SponsorItem[];
}

/**
 * Faixa de Patrocinadores — Loop Infinito Horizontal (Conectada ao CloudMusic)
 * - Suporta logos personalizadas enviadas via CloudMusic (PNG, SVG, WEBP, JPG)
 * - Suporta logos vetoriais nativas e badges tipográficos elegantes
 * - Rolagem contínua 60fps em GPU, pausa no hover/foco e retoma automaticamente
 */
export function SponsorsMarquee({ sponsors }: SponsorsMarqueeProps) {
  const builtinMap = new Map(SPONSOR_BRANDS.map((b) => [b.id, b]));

  const activeList: SponsorItem[] =
    sponsors && sponsors.length > 0
      ? sponsors.filter((s) => s.active !== false)
      : SPONSOR_BRANDS.map((b) => ({
          id: b.id,
          name: b.name,
          builtinId: b.id,
          accent: b.accent,
          active: true,
        }));

  if (activeList.length === 0) return null;

  // Garante track comprido o suficiente mesmo quando há poucos patrocinadores cadastrados
  const baseTrack =
    activeList.length < 4
      ? [...activeList, ...activeList, ...activeList]
      : activeList;
  const track = [...baseTrack, ...baseTrack];

  const renderSponsorVisual = (sponsor: SponsorItem) => {
    if (sponsor.logoUrl) {
      return (
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sponsor.logoUrl}
            alt={sponsor.name}
            loading="lazy"
            className="max-h-11 max-w-[170px] object-contain"
          />
        </div>
      );
    }

    if (sponsor.builtinId && builtinMap.has(sponsor.builtinId)) {
      return builtinMap.get(sponsor.builtinId)!.renderLogo();
    }

    return (
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "h-2.5 w-2.5 rounded-full",
            sponsor.accent === "gold" &&
              "bg-[#FFC400] shadow-[0_0_10px_#FFC400]",
            sponsor.accent === "cyan" &&
              "bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]",
            sponsor.accent === "white" && "bg-white"
          )}
        />
        <span className="font-sora text-base font-bold tracking-tight text-white">
          {sponsor.name}
        </span>
      </div>
    );
  };

  return (
    <section
      aria-label="Patrocinadores e Parceiros Institucionais"
      className="relative z-20 border-y border-white/[0.07] bg-[#060606]/95 py-10 sm:py-12"
    >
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
            <p className="font-sora text-xs font-semibold uppercase tracking-[0.24em] text-[#E2E2E2]/80">
              Quem acredita e impulsiona a longevidade ativa
            </p>
          </div>
          <p className="text-xs text-white/45">
            Passe o mouse sobre uma marca para pausar
          </p>
        </div>
      </div>

      <div className="marquee-wrapper relative w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="marquee-fade-left pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-20 bg-gradient-to-r from-[#060606] via-[#060606]/90 to-transparent sm:w-40"
        />
        <div
          aria-hidden="true"
          className="marquee-fade-right pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-20 bg-gradient-to-l from-[#060606] via-[#060606]/90 to-transparent sm:w-40"
        />

        <div className="animate-marquee flex items-center gap-3.5 py-2 sm:gap-7">
          {track.map((sponsor, index) => {
            const cardClasses = cn(
              "sponsor-card group relative flex h-16 min-w-[180px] shrink-0 items-center justify-center rounded-2xl border border-white/[0.08] bg-[#0D0D0D]/80 px-5 transition-all duration-300 sm:h-20 sm:min-w-[235px] sm:px-7",
              sponsor.accent === "gold" &&
                "hover:border-[#FFC400]/50 hover:bg-[#13110A] hover:shadow-[0_0_28px_rgba(255,196,0,0.2)]",
              sponsor.accent === "cyan" &&
                "hover:border-[#00E5FF]/50 hover:bg-[#091216] hover:shadow-[0_0_28px_rgba(0,229,255,0.2)]",
              sponsor.accent === "white" &&
                "hover:border-white/35 hover:bg-[#141414] hover:shadow-[0_0_26px_rgba(255,255,255,0.14)]"
            );

            const contentNode = (
              <div className="sponsor-svg-wrap opacity-85 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100">
                {renderSponsorVisual(sponsor)}
              </div>
            );

            if (sponsor.websiteUrl) {
              return (
                <a
                  key={`${sponsor.id}-${index}`}
                  href={sponsor.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visitar site de ${sponsor.name}`}
                  className={cardClasses}
                >
                  {contentNode}
                </a>
              );
            }

            return (
              <div
                key={`${sponsor.id}-${index}`}
                tabIndex={0}
                className={cardClasses}
              >
                {contentNode}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
