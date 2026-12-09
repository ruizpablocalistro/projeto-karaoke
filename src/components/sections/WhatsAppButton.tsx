"use client";

import React from "react";
import { motion } from "framer-motion";
import { SOCIAL_LINKS } from "@/data/site-data";
import { buildWhatsAppUrl } from "@/types/cms";

interface WhatsAppButtonProps {
  whatsappNumber?: string;
  whatsappMessage?: string;
}

/**
 * Botão Flutuante Pulsante do WhatsApp nas cores oficiais do site
 * (Amarelo Ouro #FFC400 / #FFD700 + Azul Neon #00E5FF + Preto #000000).
 */
export function WhatsAppButton({
  whatsappNumber,
  whatsappMessage,
}: WhatsAppButtonProps) {
  const href = whatsappNumber
    ? buildWhatsAppUrl(whatsappNumber, whatsappMessage || "")
    : SOCIAL_LINKS.whatsapp;

  return (
    <div className="fixed bottom-6 right-5 z-50 flex items-center gap-3 sm:bottom-8 sm:right-7">
      {/* Desktop Hover Pill */}
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar pelo WhatsApp com o Karaokê da Longevidade"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex items-center"
      >
        <span className="pointer-events-none mr-3 hidden rounded-full border border-[#FFC400]/35 bg-[#080808]/95 px-4 py-2 text-xs font-semibold tracking-wide text-white opacity-0 shadow-[0_8px_30px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 translate-x-2 sm:inline-flex sm:items-center sm:gap-2">
          <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
          Fale no WhatsApp
        </span>

        {/* Pulsing Brand Sonar Rings */}
        <span className="relative flex h-15 w-15 items-center justify-center sm:h-16 sm:w-16">
          <span
            aria-hidden="true"
            className="animate-wa-pulse-gold absolute inset-0 rounded-full bg-[#FFC400]/45"
          />
          <span
            aria-hidden="true"
            className="animate-wa-pulse-cyan absolute inset-0 rounded-full border-2 border-[#00E5FF]/70"
          />

          {/* Main Glowing Button Body */}
          <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#FFD700]/80 bg-gradient-to-br from-[#FFC400] via-[#FFD700] to-[#00E5FF] text-black shadow-[0_0_32px_rgba(255,196,0,0.5),0_0_52px_rgba(0,229,255,0.3)] transition-shadow duration-300 group-hover:shadow-[0_0_44px_rgba(255,215,0,0.75),0_0_64px_rgba(0,229,255,0.5)] sm:h-15 sm:w-15">
            <svg
              viewBox="0 0 32 32"
              fill="currentColor"
              aria-hidden="true"
              className="h-7 w-7 transition-transform duration-300 group-hover:rotate-6 sm:h-8 sm:w-8"
            >
              <path d="M16.01 3.2C8.94 3.2 3.2 8.94 3.2 16.01c0 2.26.59 4.46 1.71 6.4L3.1 28.9l6.65-1.74a12.76 12.76 0 0 0 6.26 1.64h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.06A12.72 12.72 0 0 0 16.01 3.2Zm0 23.43h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.95 1.03 1.05-3.85-.25-.4a10.6 10.6 0 0 1-1.63-5.69c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.52 3.12a10.57 10.57 0 0 1 3.11 7.52c0 5.87-4.77 10.61-10.68 10.61Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.51-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.63-.53-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
            </svg>
          </span>
        </span>
      </motion.a>
    </div>
  );
}
