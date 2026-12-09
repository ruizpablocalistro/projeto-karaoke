"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { IMPACT_METRICS } from "@/data/site-data";
import { BlurFocusReveal } from "@/components/motion/BlurFocusReveal";
import { ScaleSection } from "@/components/motion/ScaleSection";
import {
  DynamicUnderline,
  WordReveal,
} from "@/components/motion/KineticTypography";

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
}

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setDisplayValue(target);
      return;
    }

    const duration = 2100;
    const startTime = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplayValue(Math.round(target * eased));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue.toLocaleString("pt-BR")}
      {suffix}
    </span>
  );
}

export function ImpactNumbersSection() {
  return (
    <ScaleSection
      id="impacto"
      glowColor="gold"
      className="border-y border-white/[0.07] bg-[#080808] px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <BlurFocusReveal className="mx-auto max-w-4xl text-center">
          <span className="font-sora inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#00E5FF]">
            Números &amp; Impacto Real
          </span>

          <h2 className="type-section-title mt-6 text-white">
            <WordReveal text="Cada refrão cantado gera um" />{" "}
            <DynamicUnderline color="gold" delay={0.35}>
              <span className="text-[#FFC400]">impacto mensurável</span>
            </DynamicUnderline>
          </h2>

          <p className="type-body-lg mx-auto mt-6 max-w-2xl text-[#E2E2E2]/80">
            Transformando alegria em saúde emocional, protagonismo e laços
            comunitários em todo o Brasil.
          </p>
        </BlurFocusReveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric, idx) => {
            const isGold = metric.accent === "gold";
            return (
              <BlurFocusReveal key={metric.id} delay={idx * 0.08}>
                <div className="glass-panel glass-panel-hover relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7">
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] ${
                      isGold
                        ? "bg-gradient-to-r from-transparent via-[#FFC400] to-transparent"
                        : "bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent"
                    }`}
                  />

                  <div>
                    {/* Números de Impacto em Clash Display Bold */}
                    <div
                      className={`font-clash text-5xl font-bold leading-none tracking-[-0.04em] sm:text-[3.5rem] ${
                        isGold
                          ? "text-[#FFC400] drop-shadow-[0_0_26px_rgba(255,196,0,0.34)]"
                          : "text-[#00E5FF] drop-shadow-[0_0_26px_rgba(0,229,255,0.34)]"
                      }`}
                    >
                      <AnimatedCounter
                        target={metric.value}
                        prefix={metric.prefix}
                        suffix={metric.suffix}
                      />
                    </div>

                    <h3 className="font-sora mt-4 text-lg font-bold tracking-[-0.015em] text-white">
                      {metric.label}
                    </h3>
                  </div>

                  <p className="font-general mt-4 text-base leading-[1.6] text-[#E2E2E2]/78">
                    {metric.detail}
                  </p>
                </div>
              </BlurFocusReveal>
            );
          })}
        </div>
      </div>
    </ScaleSection>
  );
}
