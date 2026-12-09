"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScaleSectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  glowColor?: "gold" | "cyan" | "dual";
}

/**
 * Scale Section + Glow Dinâmico:
 * A seção cresce suavemente ao entrar na viewport e pulsa um brilho atmosférico correspondente.
 */
export function ScaleSection({
  children,
  id,
  className,
  glowColor = "dual",
}: ScaleSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 25%"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.55, 1], [0.45, 0.92, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [0.1, 0.55]);

  return (
    <section
      id={id}
      ref={ref}
      className={cn("relative overflow-hidden py-16 sm:py-24 lg:py-28", className)}
    >
      {/* Dynamic Ambient Section Glow */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        {(glowColor === "gold" || glowColor === "dual") && (
          <div
            className="absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full blur-[130px]"
            style={{ background: "rgba(255, 196, 0, 0.14)" }}
          />
        )}
        {(glowColor === "cyan" || glowColor === "dual") && (
          <div
            className="absolute -right-32 bottom-1/4 h-[420px] w-[420px] rounded-full blur-[130px]"
            style={{ background: "rgba(0, 229, 255, 0.13)" }}
          />
        )}
      </motion.div>

      <motion.div
        style={{ scale, opacity }}
        className="relative z-10 will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}
