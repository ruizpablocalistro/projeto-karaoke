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
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#000000] pt-16 pb-10">
      {/* Top Neon Gradient Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#FFC400]/70 to-transparent"
      />
      {/* Subtle Ambient Stage Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 left-1/2 h-72 w-[620px] -translate-x-1/2 rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,196,0,0.14) 0%, rgba(0,229,255,0.12) 55%, transparent 80%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 pb-14 lg:grid-cols-12">
          {/* Brand Column with OFFICIAL LOGO prominently displayed */}
          <div className="lg:col-span-5">
            <Logo size="lg" src={logoSrc} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#E2E2E2]/75">
              A música que conecta gerações e transforma vidas. Experiências
              intergeracionais que unem entretenimento, inclusão, alegria e
              longevidade ativa.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram oficial do Karaokê da Longevidade"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-all hover:scale-105 hover:border-[#FFC400] hover:bg-white/[0.08]"
              >
                <InstagramIcon size={24} />
              </a>
              <a
                href={links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook oficial do Karaokê da Longevidade"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-all hover:scale-105 hover:border-[#00E5FF] hover:bg-white/[0.08]"
              >
                <FacebookIcon size={24} />
              </a>
              <a
                href={fullFilmUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Assistir Filme Completo no YouTube"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-all hover:scale-105 hover:border-[#00E5FF] hover:bg-white/[0.08]"
              >
                <YouTubeIcon size={25} />
              </a>
              <a
                href={`mailto:${links.email}`}
                aria-label="Enviar e-mail para o Karaokê da Longevidade"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all hover:border-[#FFC400] hover:bg-[#FFC400]/15 hover:text-[#FFC400]"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sora text-xs font-semibold uppercase tracking-[0.24em] text-[#FFC400]">
              Navegação
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#E2E2E2]/80 transition-colors hover:text-[#00E5FF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts & Social Column */}
          <div className="lg:col-span-4">
            <h3 className="font-sora text-xs font-semibold uppercase tracking-[0.24em] text-[#00E5FF]">
              Contatos Oficiais
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#E2E2E2]/80">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC400]" />
                <a
                  href={`mailto:${links.email}`}
                  className="transition-colors hover:text-white"
                >
                  {links.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                <span>{links.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-3">
                <InstagramIcon size={18} />
                <a
                  href={links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#00E5FF]"
                >
                  {links.instagramHandle}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FacebookIcon size={18} />
                <a
                  href={links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FFC400]"
                >
                  {links.facebookHandle}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                <span>{links.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Karaokê da Longevidade. Todos os
            direitos reservados.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Voltar ao topo da página"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#E2E2E2] transition-all hover:border-[#FFC400] hover:text-[#FFC400] cursor-pointer"
          >
            Voltar ao topo
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
