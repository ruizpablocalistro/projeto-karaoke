"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ScrollFillTextProps {
  text: string;
  highlightWords?: string[];
  className?: string;
}

/**
 * Efeito de Máscara de Preenchimento no Scroll (GSAP ScrollTrigger):
 * As palavras começam sutis e vão se iluminando progressivamente conforme o usuário desce a página.
 */
export function ScrollFillText({
  text,
  highlightWords = [],
  className,
}: ScrollFillTextProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll(".scroll-fill-word");
      gsap.fromTo(
        words,
        {
          opacity: 0.16,
          filter: "blur(3px)",
          y: 8,
        },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "bottom 52%",
            scrub: 0.8,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text]);

  const normalizedHighlights = highlightWords.map((w) => w.toLowerCase());
  const words = text.split(" ");

  return (
    <p ref={containerRef} className={cn("leading-snug", className)}>
      {words.map((word, index) => {
        const clean = word.replace(/[.,!?;:"]/g, "").toLowerCase();
        const isGold = normalizedHighlights.includes(clean);

        return (
          <span
            key={`${word}-${index}`}
            className={cn(
              "scroll-fill-word mr-[0.28em] inline-block will-change-[opacity,filter,transform]",
              isGold
                ? "bg-gradient-to-r from-[#FFC400] via-[#FFD700] to-[#00E5FF] bg-clip-text text-transparent"
                : "text-white"
            )}
          >
            {word}
          </span>
        );
      })}
    </p>
  );
}
