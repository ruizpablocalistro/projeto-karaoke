"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollLinearPathProps {
  className?: string;
  variant?: "wave" | "straight";
}

/**
 * Efeito Linear: Linhas luminosas em neon dourado e azul desenhando-se ao rolar.
 */
export function ScrollLinearPath({
  className,
  variant = "wave",
}: ScrollLinearPathProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "end 45%"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.25, 1], [0.15, 0.9, 1]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none relative w-full overflow-hidden", className)}
    >
      <svg
        viewBox="0 0 1200 64"
        fill="none"
        preserveAspectRatio="none"
        className="h-12 w-full sm:h-16"
      >
        <defs>
          <linearGradient id="linearNeonStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0" />
            <stop offset="22%" stopColor="#00E5FF" stopOpacity="0.95" />
            <stop offset="52%" stopColor="#FFC400" stopOpacity="1" />
            <stop offset="82%" stopColor="#FFD700" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Base dim guide line */}
        <path
          d={
            variant === "wave"
              ? "M 0 32 Q 300 4 600 32 T 1200 32"
              : "M 0 32 L 1200 32"
          }
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1.5"
        />

        {/* Animated luminous path drawn by scroll */}
        <motion.path
          d={
            variant === "wave"
              ? "M 0 32 Q 300 4 600 32 T 1200 32"
              : "M 0 32 L 1200 32"
          }
          stroke="url(#linearNeonStroke)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ pathLength, opacity: glowOpacity }}
        />
      </svg>
    </div>
  );
}
