"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

/**
 * Logo Oficial — Karaokê da Longevidade
 *
 * IMPORTANTE:
 * Este componente exibe exclusivamente a arte oficial da marca, sem recriações
 * ou modificações vetoriais. Compatível com SVG, PNG, WEBP e JPG.
 * No Modo Claro, aplica uma moldura escura refinada para preservar 100% do
 * contraste e da fidelidade da arte original.
 */
export const OFFICIAL_LOGO_SRC = "/images/logo-oficial.jpg";

export interface LogoProps {
  src?: string;
  alt?: string;
  size?: "sm" | "md" | "lg" | "xl";
  asLink?: boolean;
  priority?: boolean;
  withGlow?: boolean;
  /** Quando true, indica que a logo está sobre uma área escura/fotográfica */
  onDarkSurface?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "h-10 w-[132px]",
  md: "h-12 w-[158px] sm:h-14 sm:w-[184px]",
  lg: "h-16 w-[212px] sm:h-20 sm:w-[264px]",
  xl: "h-24 w-[316px] sm:h-28 sm:w-[368px]",
};

export function Logo({
  src = OFFICIAL_LOGO_SRC,
  alt = "Karaokê da Longevidade — Logo Oficial",
  size = "md",
  asLink = true,
  priority = false,
  withGlow = true,
  onDarkSurface = false,
  className,
}: LogoProps) {
  const { theme } = useTheme();
  const isSvg = src.toLowerCase().endsWith(".svg");
  const needsLightBadge = theme === "light" && !onDarkSurface && !isSvg;

  const logoVisual = (
    <span
      className={cn(
        "group relative inline-flex items-center justify-center select-none transition-all duration-300",
        needsLightBadge
          ? "rounded-2xl bg-[#070707] px-3 py-1.5 ring-1 ring-[#FFC400]/45 shadow-[0_8px_24px_rgba(15,23,42,0.16)]"
          : "",
        className
      )}
    >
      <span className={cn("relative inline-flex items-center justify-center", SIZE_CLASSES[size])}>
        {withGlow && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-70"
            style={{
              background:
                "radial-gradient(circle at 30% 50%, rgba(0, 229, 255, 0.32), transparent 60%), radial-gradient(circle at 75% 50%, rgba(255, 196, 0, 0.34), transparent 60%)",
            }}
          />
        )}

        {isSvg ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            className="relative z-10 h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 180px, (max-width: 1024px) 260px, 368px"
            className={cn(
              "relative z-10 object-contain transition-transform duration-300 group-hover:scale-[1.03]",
              !needsLightBadge && "mix-blend-lighten"
            )}
          />
        )}
      </span>
    </span>
  );

  if (!asLink) {
    return logoVisual;
  }

  return (
    <Link
      href="#inicio"
      aria-label="Voltar ao início — Karaokê da Longevidade"
      className="inline-flex items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF]"
    >
      {logoVisual}
    </Link>
  );
}
