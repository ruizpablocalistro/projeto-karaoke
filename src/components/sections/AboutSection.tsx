"use client";

import React from "react";
import { Compass, HeartHandshake, History, Target } from "lucide-react";
import { ABOUT_PILLARS, type PillarCard } from "@/data/site-data";
import { ScaleSection } from "@/components/motion/ScaleSection";
import { ScrollFillText } from "@/components/motion/ScrollFillText";
import { ScrollLinearPath } from "@/components/motion/ScrollLinearPath";
import { BlurFocusReveal } from "@/components/motion/BlurFocusReveal";
import { AnimatedGeometries } from "@/components/motion/AnimatedGeometries";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { ScrollTypingText } from "@/components/motion/KineticTypography";

const ICON_MAP: Record<PillarCard["iconName"], React.ElementType> = {
  History,
  Compass,
  Target,
  HeartHandshake,
};

export function AboutSection() {
  return (
    <ScaleSection
      id="sobre"
      glowColor="dual"
      className="bg-[#000000] px-4 sm:px-6 lg:px-8"
    >
      <AnimatedGeometries />

      <div className="mx-auto max-w-7xl">
        {/* Eyebrow + Scroll Typing Storytelling Lead */}
        <BlurFocusReveal>
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#FFC400]/30 bg-[#FFC400]/10 px-4 py-1.5 font-sora text-xs font-semibold uppercase tracking-[0.24em] text-[#FFC400]">
            Sobre o Projeto • Storytelling
          </div>
        </BlurFocusReveal>

        <ScrollTypingText
          text="Quando a música começa, as barreiras entre gerações desaparecem."
          className="font-sora mb-6 text-lg font-semibold tracking-[-0.015em] sm:text-2xl"
        />

        {/* Scroll-linked Manifesto Fill Mask — Clash Display refinado */}
        <div className="max-w-4xl">
          <ScrollFillText
            text="Acreditamos que envelhecer não é diminuir o volume da vida — é subir no palco, segurar o microfone e celebrar cada memória com energia, dignidade e pertencimento."
            highlightWords={["palco", "microfone", "energia", "pertencimento"]}
            className="type-display-call text-2xl font-medium sm:text-4xl lg:text-[2.75rem] lg:leading-[1.18]"
          />
        </div>

        {/* Luminous Linear Scroll Divider */}
        <div className="my-12 sm:my-16">
          <ScrollLinearPath variant="wave" />
        </div>

        {/* Four Pillars Grid — Sora Headings + General Sans Body */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {ABOUT_PILLARS.map((pillar, index) => {
            const Icon = ICON_MAP[pillar.iconName];
            const isGold = pillar.accent === "gold";

            return (
              <BlurFocusReveal key={pillar.id} delay={index * 0.08}>
                <SpotlightCard accent={pillar.accent} className="h-full p-7 sm:p-9">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-6 flex items-center justify-between">
                        <span
                          className={`font-sora text-xs font-semibold tracking-[0.22em] ${
                            isGold ? "text-[#FFC400]" : "text-[#00E5FF]"
                          }`}
                        >
                          {pillar.eyebrow}
                        </span>
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                            isGold
                              ? "border-[#FFC400]/35 bg-[#FFC400]/10 text-[#FFC400] shadow-[0_0_24px_rgba(255,196,0,0.2)]"
                              : "border-[#00E5FF]/35 bg-[#00E5FF]/10 text-[#00E5FF] shadow-[0_0_24px_rgba(0,229,255,0.2)]"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>

                      <h3 className="font-sora text-2xl font-bold leading-snug tracking-[-0.02em] text-white sm:text-[1.7rem]">
                        {pillar.title}
                      </h3>

                      <p className="type-body-lg mt-4 text-[#E2E2E2]/85">
                        {pillar.description}
                      </p>
                    </div>

                    <div
                      className={`mt-8 h-[2px] w-16 rounded-full transition-all duration-500 group-hover:w-32 ${
                        isGold
                          ? "bg-gradient-to-r from-[#FFC400] to-transparent"
                          : "bg-gradient-to-r from-[#00E5FF] to-transparent"
                      }`}
                    />
                  </div>
                </SpotlightCard>
              </BlurFocusReveal>
            );
          })}
        </div>
      </div>
    </ScaleSection>
  );
}
