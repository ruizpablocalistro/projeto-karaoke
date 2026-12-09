"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Heart,
  Mic2,
  Music,
  Users,
} from "lucide-react";
import { EXPERIENCES, type ExperienceItem } from "@/data/site-data";
import { ScaleSection } from "@/components/motion/ScaleSection";
import { BlurFocusReveal } from "@/components/motion/BlurFocusReveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  HighlightSweep,
  WordReveal,
} from "@/components/motion/KineticTypography";

const ICON_MAP: Record<ExperienceItem["iconName"], React.ElementType> = {
  Mic2,
  Building2,
  Heart,
  Music,
  GraduationCap,
  Users,
};

interface ExperiencesSectionProps {
  bannerImage?: string;
}

export function ExperiencesSection({
  bannerImage = "/images/experience-stage.jpg",
}: ExperiencesSectionProps) {
  return (
    <ScaleSection
      id="experiencias"
      glowColor="cyan"
      className="bg-[#000000] px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <BlurFocusReveal className="max-w-3xl">
            <span className="font-sora inline-flex items-center gap-2 rounded-full border border-[#FFC400]/30 bg-[#FFC400]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#FFC400]">
              Formatos &amp; Experiências
            </span>

            <h2 className="type-section-title mt-5 text-white">
              <WordReveal text="Um espetáculo desenhado para" />{" "}
              <HighlightSweep accent="gold" delay={0.3}>
                <span className="text-[#FFC400]">cada público e ocasião</span>
              </HighlightSweep>
            </h2>
          </BlurFocusReveal>

          <BlurFocusReveal delay={0.12}>
            <p className="type-body-lg max-w-md text-[#E2E2E2]/80">
              Da atmosfera intimista de uma oficina à energia vibrante de um
              festival corporativo ou social — levamos estrutura de palco
              completa e curadoria humana.
            </p>
          </BlurFocusReveal>
        </div>

        {/* 6 Premium Experience Cards — Sora Titles + General Sans Copy */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((exp, idx) => {
            const Icon = ICON_MAP[exp.iconName];
            const isGold = exp.accent === "gold";

            return (
              <BlurFocusReveal key={exp.id} delay={idx * 0.06}>
                <SpotlightCard accent={exp.accent} className="h-full p-7">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-6 flex items-center justify-between">
                        <div
                          className={`flex h-13 w-13 items-center justify-center rounded-2xl border transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${
                            isGold
                              ? "border-[#FFC400]/40 bg-[#FFC400]/12 text-[#FFC400] shadow-[0_0_24px_rgba(255,196,0,0.22)]"
                              : "border-[#00E5FF]/40 bg-[#00E5FF]/12 text-[#00E5FF] shadow-[0_0_24px_rgba(0,229,255,0.22)]"
                          }`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>

                        <span className="font-sora rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#E2E2E2]/80">
                          {exp.tag}
                        </span>
                      </div>

                      <h3 className="font-sora text-2xl font-bold tracking-[-0.02em] text-white transition-colors group-hover:text-[#FFD700]">
                        {exp.title}
                      </h3>

                      <p className="font-general mt-3 text-base leading-[1.6] text-[#E2E2E2]/80">
                        {exp.description}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {exp.highlights.map((item) => (
                          <li
                            key={item}
                            className="font-general flex items-center gap-2 text-sm font-medium text-white/85"
                          >
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 ${
                                isGold ? "text-[#FFC400]" : "text-[#00E5FF]"
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 border-t border-white/[0.08] pt-5">
                      <a
                        href="#contato"
                        className={`font-sora inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                          isGold
                            ? "text-[#FFC400] hover:text-[#FFD700]"
                            : "text-[#00E5FF] hover:text-white"
                        }`}
                      >
                        Solicitar formato
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </BlurFocusReveal>
            );
          })}
        </div>

        {/* Full-Width Festival Feature Banner — Clash Display Grande Chamada */}
        <BlurFocusReveal delay={0.18} className="mt-12">
          <div className="photo-surface relative overflow-hidden rounded-[2rem] border border-white/12 bg-[#080808]">
            <div className="absolute inset-0">
              <Image
                src={bannerImage}
                alt="Palco iluminado do festival Karaokê da Longevidade com plateia celebrando"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-center opacity-45"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/82 to-black/35" />
            </div>

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="font-sora text-xs font-semibold uppercase tracking-[0.25em] text-[#00E5FF]">
                  Produção Completa Turn-Key
                </span>
                <h3 className="type-display-call mt-3 text-3xl text-white sm:text-5xl">
                  Leve o Karaokê da Longevidade para o{" "}
                  <span className="text-[#FFC400]">seu próximo palco.</span>
                </h3>
                <p className="type-body-lg mt-4 text-[#E2E2E2]/85">
                  Cuidamos de tudo: direção artística, som profissional,
                  iluminação cênica, catálogo musical intergeracional e
                  mediação acolhedora.
                </p>
              </div>

              <MagneticButton>
                <Button
                  asChild
                  variant="gold"
                  size="lg"
                  className="font-sora shrink-0 font-bold"
                >
                  <a href="#contato">
                    Criar Minha Experiência
                    <ArrowUpRight className="h-5 w-5" />
                  </a>
                </Button>
              </MagneticButton>
            </div>
          </div>
        </BlurFocusReveal>
      </div>
    </ScaleSection>
  );
}
