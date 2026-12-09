"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;

interface CharacterRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

/**
 * Character Reveal + Blur Reveal:
 * Revela cada caractere com leve desfoque e elevação vertical mascarada.
 */
export function CharacterReveal({
  text,
  className,
  delay = 0,
  stagger = 0.022,
  immediate = false,
}: CharacterRevealProps) {
  const words = text.split(" ");
  let charCursor = 0;

  return (
    <span className={cn("inline", className)} aria-label={text}>
      {words.map((word, wIdx) => {
        const startOffset = charCursor;
        charCursor += word.length + 1;

        return (
          <span
            key={`${word}-${wIdx}`}
            aria-hidden="true"
            className="mr-[0.26em] inline-block whitespace-nowrap last:mr-0"
          >
            {Array.from(word).map((char, cIdx) => {
              const charDelay = delay + (startOffset + cIdx) * stagger;
              return (
                <motion.span
                  key={`${char}-${cIdx}`}
                  initial={{ opacity: 0, y: "0.42em", filter: "blur(8px)" }}
                  animate={
                    immediate
                      ? { opacity: 1, y: "0em", filter: "blur(0px)" }
                      : undefined
                  }
                  whileInView={
                    !immediate
                      ? { opacity: 1, y: "0em", filter: "blur(0px)" }
                      : undefined
                  }
                  viewport={!immediate ? { once: true, amount: 0.35 } : undefined}
                  transition={{
                    duration: 0.62,
                    delay: charDelay,
                    ease: PREMIUM_EASE,
                  }}
                  className="inline-block will-change-[transform,opacity,filter]"
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

interface WordRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

/**
 * Word Reveal + Masked Slide Up + Stagger Animation
 */
export function WordReveal({
  text,
  className,
  delay = 0,
  stagger = 0.055,
  immediate = false,
}: WordRevealProps) {
  const words = text.split(" ");

  return (
    <span className={cn("inline", className)} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          aria-hidden="true"
          className="mr-[0.24em] inline-block overflow-hidden pb-[0.08em] align-bottom last:mr-0"
        >
          <motion.span
            initial={{ opacity: 0, y: "105%", filter: "blur(6px)" }}
            animate={
              immediate
                ? { opacity: 1, y: "0%", filter: "blur(0px)" }
                : undefined
            }
            whileInView={
              !immediate
                ? { opacity: 1, y: "0%", filter: "blur(0px)" }
                : undefined
            }
            viewport={!immediate ? { once: true, amount: 0.3 } : undefined}
            transition={{
              duration: 0.72,
              delay: delay + idx * stagger,
              ease: PREMIUM_EASE,
            }}
            className="inline-block will-change-[transform,opacity,filter]"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface DynamicUnderlineProps {
  children: React.ReactNode;
  className?: string;
  color?: "gold" | "cyan";
  delay?: number;
  immediate?: boolean;
}

/**
 * Dynamic Underline:
 * Traço luminoso desenhado organicamente sob palavras estratégicas.
 */
export function DynamicUnderline({
  children,
  className,
  color = "gold",
  delay = 0.45,
  immediate = false,
}: DynamicUnderlineProps) {
  const strokeColor = color === "gold" ? "#FFC400" : "#00E5FF";
  const glowColor =
    color === "gold"
      ? "drop-shadow(0 0 12px rgba(255,196,0,0.75))"
      : "drop-shadow(0 0 12px rgba(0,229,255,0.75))";

  return (
    <span className={cn("relative inline-block", className)}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 18"
        fill="none"
        preserveAspectRatio="none"
        style={{ filter: glowColor }}
        className="pointer-events-none absolute -bottom-2.5 left-0 h-[8px] w-full sm:-bottom-3 sm:h-[10px]"
      >
        <motion.path
          d="M 4 13 Q 160 3 316 11"
          stroke={strokeColor}
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={immediate ? { pathLength: 1, opacity: 1 } : undefined}
          whileInView={!immediate ? { pathLength: 1, opacity: 1 } : undefined}
          viewport={!immediate ? { once: true, amount: 0.5 } : undefined}
          transition={{ duration: 0.95, delay, ease: PREMIUM_EASE }}
        />
      </svg>
    </span>
  );
}

interface HighlightSweepProps {
  children: React.ReactNode;
  className?: string;
  accent?: "gold" | "cyan";
  delay?: number;
}

/**
 * Highlight Animation:
 * Faixa sutil de destaque luminoso desliza por trás da frase-chave ao entrar na viewport.
 */
export function HighlightSweep({
  children,
  className,
  accent = "gold",
  delay = 0.2,
}: HighlightSweepProps) {
  return (
    <span className={cn("relative inline-block px-1.5", className)}>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, delay, ease: PREMIUM_EASE }}
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0.5 top-1 -z-10 origin-left rounded-md",
          accent === "gold"
            ? "bg-gradient-to-r from-[#FFC400]/26 via-[#FFD700]/18 to-transparent"
            : "bg-gradient-to-r from-[#00E5FF]/24 via-[#00CFFF]/16 to-transparent"
        )}
      />
      {children}
    </span>
  );
}

interface ScrollTypingTextProps {
  text: string;
  className?: string;
}

/**
 * Scroll Typing Effect:
 * Digitação reativa ao scroll — os caracteres vão sendo revelados conforme a rolagem.
 */
export function ScrollTypingText({ text, className }: ScrollTypingTextProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 52%"],
  });

  const charCount = useTransform(scrollYProgress, [0, 1], [0, text.length]);
  const [visibleCount, setVisibleCount] = useState(0);

  useMotionValueEvent(charCount, "change", (latest) => {
    setVisibleCount(Math.round(latest));
  });

  return (
    <div ref={ref} className={cn("relative", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="text-white">
        {text.slice(0, visibleCount)}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "animate-cursor-blink ml-0.5 inline-block h-[1em] w-[2.5px] translate-y-[0.12em] rounded-full bg-[#FFC400] shadow-[0_0_10px_#FFC400]",
          visibleCount >= text.length && "opacity-0"
        )}
      />
      <span aria-hidden="true" className="typing-ghost text-white/15">
        {text.slice(visibleCount)}
      </span>
    </div>
  );
}
