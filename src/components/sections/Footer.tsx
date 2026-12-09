"use client";

import React from "react";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from "@/components/brand/SocialIcons";
import { NAV_LINKS, SOCIAL_LINKS, VIDEOS } from "@/data/site-data";
import type { SocialLinksData } from "@/types/cms";

interface FooterProps {
  socialLinks?: SocialLinksData;
  fullFilmUrl?: string;
  logoSrc?: string;
}

export function Footer({
  socialLinks,
  fullFilmUrl = VIDEOS.fullFilm.url,
  logoSrc,
}: FooterProps) {
  const links = socialLinks || SOCIAL_LINKS;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#000000] py-10 sm:py-12">
      {/* Top Neon Gradient Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#FFC400]/70 to-transparent"
      />
      {/* Subtle Ambient Stage Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/2 h-56 w-[480px] -translate-x-1/2 rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,196,0,0.12) 0%, rgba(0,229,255,0.1) 55%, transparent 80%)",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
        {/* Official Logo Centered & Compact */}
        <Logo size="md" src={logoSrc} />

        <p className="font-general mt-3 max-w-lg text-xs leading-relaxed text-[#E2E2E2]/75 sm:text-sm">
          A música que conecta gerações e transforma vidas — entretenimento,
          inclusão, alegria e longevidade ativa.
        </p>

        {/* Compact Horizontal Centered Navigation */}
        <nav
          aria-label="Navegação do rodapé"
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-general text-xs font-medium text-[#E2E2E2]/80 transition-colors hover:text-[#FFC400] sm:text-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Centered Social Icons */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <a
            href={links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram oficial do Karaokê da Longevidade"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-all hover:scale-105 hover:border-[#FFC400] hover:bg-white/[0.08]"
          >
            <InstagramIcon size={21} />
          </a>
          <a
            href={links.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook oficial do Karaokê da Longevidade"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-all hover:scale-105 hover:border-[#00E5FF] hover:bg-white/[0.08]"
          >
            <FacebookIcon size={21} />
          </a>
          <a
            href={fullFilmUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Assistir Filme Completo no YouTube"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-all hover:scale-105 hover:border-[#00E5FF] hover:bg-white/[0.08]"
          >
            <YouTubeIcon size={22} />
          </a>
          <a
            href={`mailto:${links.email}`}
            aria-label="Enviar e-mail para o Karaokê da Longevidade"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all hover:border-[#FFC400] hover:bg-[#FFC400]/15 hover:text-[#FFC400]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        {/* Compact Centered Contacts Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#E2E2E2]/70">
          <a
            href={`mailto:${links.email}`}
            className="inline-flex items-center gap-1.5 break-all transition-colors hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#FFC400]" />
            <span>{links.email}</span>
          </a>
          <span className="inline-flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#00E5FF]" />
            <span>{links.phoneDisplay}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FFC400]" />
            <span>{links.location}</span>
          </span>
        </div>

        {/* Centered Bottom Bar + Back to Top (zero overlap with WhatsApp button) */}
        <div className="mt-7 flex w-full flex-col items-center gap-3 border-t border-white/10 pt-5 text-xs text-white/55">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Voltar ao topo da página"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold text-[#E2E2E2] transition-all hover:border-[#FFC400] hover:text-[#FFC400] cursor-pointer"
          >
            Voltar ao topo
            <ArrowUp className="h-3.5 w-3.5" />
          </button>

          <p>
            © {new Date().getFullYear()} Karaokê da Longevidade. Todos os
            direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
