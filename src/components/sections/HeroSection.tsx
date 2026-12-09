"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { LightParticles } from "@/components/motion/LightParticles";
import {
  CharacterReveal,
  DynamicUnderline,
} from "@/components/motion/KineticTypography";
import { InteractiveMusicalHeadline } from "@/components/motion/FloatingMusicNotes";

interface HeroSectionProps {
  onWatchTrailer: () => void;
  heroBackground?: string;
}

export function HeroSection({
  onWatchTrailer,
  heroBackground = "/images/hero-stage.jpg",
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Parallax depth transforms
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="photo-surface relative flex min-h-[92svh] w-full items-center overflow-hidden bg-black pt-24 pb-14 sm:min-h-screen sm:pt-32 sm:pb-16"
    >
      {/* Parallax Cinematic Stage Background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src={heroBackground}
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/78 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/75" />
      </motion.div>

      {/* Stage Volumetric Beams & Reflections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        <div
          className="animate-beam-left absolute -left-24 -top-24 h-[680px] w-[360px] origin-top blur-[95px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,196,0,0.42) 0%, rgba(255,215,0,0.14) 55%, transparent 100%)",
          }}
        />
        <div
          className="animate-beam-right absolute -right-16 -top-28 h-[680px] w-[380px] origin-top blur-[100px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,229,255,0.4) 0%, rgba(0,207,255,0.12) 55%, transparent 100%)",
          }}
        />
        <div
          className="animate-neon-breathe absolute bottom-[-160px] left-1/2 h-[340px] w-[860px] -translate-x-1/2 rounded-full blur-[130px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,196,0,0.22) 0%, rgba(0,229,255,0.16) 50%, transparent 75%)",
          }}
        />
        <div className="bg-stage-grid absolute inset-0 opacity-40" />
      </div>

      {/* Interactive Light Particles Canvas */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        <LightParticles count={52} />
      </div>

      {/* Main Hero Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl">
          {/* Live Equalizer Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/12 bg-black/65 px-4 py-1.5 backdrop-blur-xl"
          >
            <span className="flex h-3.5 items-end gap-[3px]" aria-hidden="true">
              <span
                className="animate-eq-bar h-full w-[2.5px] rounded-full bg-[#FFC400]"
                style={{ animationDelay: "0s" }}
              />
              <span
                className="animate-eq-bar h-full w-[2.5px] rounded-full bg-[#FFD700]"
                style={{ animationDelay: "0.2s" }}
              />
              <span
                className="animate-eq-bar h-full w-[2.5px] rounded-full bg-[#00E5FF]"
                style={{ animationDelay: "0.4s" }}
              />
              <span
                className="animate-eq-bar h-full w-[2.5px] rounded-full bg-[#00CFFF]"
                style={{ animationDelay: "0.15s" }}
              />
            </span>
            <span className="font-sora text-[10px] font-medium uppercase tracking-[0.16em] text-[#E2E2E2]/90 sm:text-[11px] sm:tracking-[0.22em]">
              Movimento Nacional • Longevidade Ativa &amp; Música
            </span>
          </motion.div>

          {/* Editorial Hero Headline com Notas Musicais Luminosas saindo */}
          <InteractiveMusicalHeadline className="py-1">
            <h1 className="type-hero text-white">
              <span className="block font-medium text-white/95">
                <CharacterReveal
                  text="A música que"
                  immediate
                  delay={0.08}
                  stagger={0.022}
                />
              </span>
              <span className="mt-1.5 block pb-2 sm:mt-2">
                <DynamicUnderline color="gold" delay={0.68} immediate>
                  <span className="font-semibold text-[#FFC400] drop-shadow-[0_0_28px_rgba(255,196,0,0.3)]">
                    <CharacterReveal
                      text="conecta gerações"
                      immediate
                      delay={0.28}
                      stagger={0.022}
                    />
                  </span>
                </DynamicUnderline>
              </span>
              <span className="mt-1.5 block font-medium text-white sm:mt-2">
                <CharacterReveal
                  text="e transforma vidas."
                  immediate
                  delay={0.56}
                  stagger={0.02}
                />
              </span>
            </h1>
          </InteractiveMusicalHeadline>

          {/* Hero Subtitle — General Sans refinado e equilibrado */}
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.85,
              delay: 0.72,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-general mt-7 max-w-xl text-base font-normal leading-[1.68] text-[#E2E2E2]/85 sm:text-lg"
          >
            Experiências que unem{" "}
            <span className="font-medium text-white">entretenimento</span>,{" "}
            <span className="font-medium text-white">
              desenvolvimento humano
            </span>
            , alegria e{" "}
            <span className="font-medium text-[#00E5FF]">
              longevidade ativa
            </span>
            .
          </motion.p>

          {/* Hero Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.86,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <MagneticButton className="w-full sm:w-auto">
              <Button
                asChild
                variant="gold"
                size="lg"
                className="font-sora h-12 w-full px-7 text-sm font-semibold tracking-tight sm:h-13 sm:w-auto sm:text-base"
              >
                <a href="#sobre">
                  Conheça o Projeto
                  <ArrowDownRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </a>
              </Button>
            </MagneticButton>

            <MagneticButton className="w-full sm:w-auto">
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={onWatchTrailer}
                className="font-sora h-12 w-full border-white/20 bg-black/55 px-7 text-sm font-medium text-white hover:border-[#00E5FF] hover:bg-[#00E5FF]/15 sm:h-13 sm:w-auto sm:text-base"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#00E5FF]/20 text-[#00E5FF] shadow-[0_0_16px_rgba(0,229,255,0.45)]">
                  <Play className="ml-0.5 h-3 w-3 fill-current" />
                </span>
                Assistir Trailer
              </Button>
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
