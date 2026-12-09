"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: "gold" | "cyan";
}

/**
 * Card interativo com brilho dinâmico que acompanha o ponteiro do mouse.
 */
export function SpotlightCard({
  children,
  className,
  accent = "gold",
}: SpotlightCardProps) {
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const spotlightRgb =
    accent === "gold" ? "255, 196, 0" : "0, 229, 255";

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "spotlight-surface group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B0B0B]/90 transition-all duration-500 hover:-translate-y-1.5",
        accent === "gold"
          ? "hover:border-[#FFC400]/45 hover:shadow-[0_24px_60px_-24px_rgba(255,196,0,0.28)]"
          : "hover:border-[#00E5FF]/45 hover:shadow-[0_24px_60px_-24px_rgba(0,229,255,0.28)]",
        className
      )}
    >
      {/* Dynamic pointer glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(${spotlightRgb}, 0.16), transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
