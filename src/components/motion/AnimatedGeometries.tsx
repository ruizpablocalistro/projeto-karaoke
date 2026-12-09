"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedGeometriesProps {
  className?: string;
}

/**
 * Geometrias Animadas com Parallax suave para profundidade visual futurista.
 */
export function AnimatedGeometries({ className }: AnimatedGeometriesProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateSlow = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const rotateReverse = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const yFloat = useTransform(scrollYProgress, [0, 1], [-35, 45]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {/* Orbital Ring Left */}
      <motion.svg
        style={{ rotate: rotateSlow, y: yFloat }}
        viewBox="0 0 320 320"
        fill="none"
        className="absolute -left-24 top-12 h-64 w-64 opacity-25 sm:h-80 sm:w-80"
      >
        <circle
          cx="160"
          cy="160"
          r="142"
          stroke="url(#geoGold)"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="160"
          cy="160"
          r="102"
          stroke="rgba(0,229,255,0.45)"
          strokeWidth="1"
        />
        <polygon
          points="160,34 268,220 52,220"
          stroke="rgba(255,196,0,0.3)"
          strokeWidth="1"
        />
        <defs>
          <linearGradient id="geoGold" x1="0" y1="0" x2="320" y2="320">
            <stop stopColor="#FFC400" />
            <stop offset="1" stopColor="#00E5FF" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Geometric Diamond Frame Right */}
      <motion.svg
        style={{ rotate: rotateReverse }}
        viewBox="0 0 280 280"
        fill="none"
        className="absolute -right-20 bottom-10 h-56 w-56 opacity-20 sm:h-72 sm:w-72"
      >
        <rect
          x="45"
          y="45"
          width="190"
          height="190"
          rx="28"
          stroke="#00E5FF"
          strokeWidth="1"
          strokeDasharray="8 8"
        />
        <rect
          x="78"
          y="78"
          width="124"
          height="124"
          rx="18"
          stroke="#FFC400"
          strokeWidth="1"
          transform="rotate(45 140 140)"
        />
      </motion.svg>
    </div>
  );
}
