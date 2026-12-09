"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Logo Oficial — Karaokê da Longevidade
 *
 * IMPORTANTE:
 * Este componente exibe exclusivamente a arte oficial da marca, sem recriações
 * ou modificações vetoriais. Para atualizar ou trocar o arquivo da logo no futuro
 * (SVG, PNG, WEBP ou JPG), basta substituir o arquivo em `/public/images/` e
 * atualizar a constante `OFFICIAL_LOGO_SRC` abaixo ou passar `src` via prop.
 */
export const OFFICIAL_LOGO_SRC = "/images/logo-oficial.jpg";

export interface LogoProps {
  /** Caminho customizado (compatível com .svg, .png, .webp, .jpg) */
  src?: string;
  /** Texto alternativo acessível */
  alt?: string;
  /** Tamanhos pré-definidos equilibrados para Navbar, Hero e Footer */
  size?: "sm" | "md" | "lg" | "xl";
  /** Envolve a logo em link para o topo da página */
  asLink?: boolean;
  /** Prioridade de carregamento LCP (Next/Image) */
  priority?: boolean;
  /** Efeito sutil de brilho de palco ao redor da logo */
  withGlow?: boolean;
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
  className,
}: LogoProps) {
  const isSvg = src.toLowerCase().endsWith(".svg");

  const logoVisual = (
    <span
      className={cn(
        "group relative inline-flex items-center justify-center select-none",
        SIZE_CLASSES[size],
        className
      )}
    >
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
        /* Renderização direta preservando nitidez infinita caso seja substituída por .svg */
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
          className="relative z-10 object-contain mix-blend-lighten transition-transform duration-300 group-hover:scale-[1.03]"
        />
      )}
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
