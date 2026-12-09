"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Play, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { NAV_LINKS } from "@/data/site-data";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenTrailer: () => void;
  logoSrc?: string;
}

export function Navbar({ onOpenTrailer, logoSrc }: NavbarProps) {
  const { theme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLightScrolled = theme === "light" && scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        !scrolled && "photo-surface bg-gradient-to-b from-black/82 via-black/40 to-transparent py-4",
        scrolled &&
          !isLightScrolled &&
          "border-b border-white/10 bg-black/82 py-2.5 backdrop-blur-2xl shadow-[0_12px_40px_rgba(0,0,0,0.7)]",
        isLightScrolled &&
          "border-b border-slate-900/10 bg-white/90 py-2.5 backdrop-blur-2xl shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo
          size="md"
          priority
          src={logoSrc}
          onDarkSurface={!isLightScrolled}
        />

        {/* Desktop Nav */}
        <nav
          aria-label="Navegação principal"
          className={cn(
            "hidden items-center gap-1 rounded-full border px-2.5 py-1.5 backdrop-blur-md lg:flex",
            isLightScrolled
              ? "border-slate-900/10 bg-slate-900/[0.04]"
              : "border-white/10 bg-white/[0.04]"
          )}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200",
                isLightScrolled
                  ? "text-slate-700 hover:bg-slate-900/[0.06] hover:text-[#9A5B00]"
                  : "text-[#E2E2E2] hover:bg-white/[0.08] hover:text-[#FFC400]"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Theme Toggle */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <button
            type="button"
            onClick={onOpenTrailer}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer",
              isLightScrolled
                ? "border-[#007491]/35 bg-[#007491]/10 text-[#007491] hover:border-[#007491] hover:bg-[#007491]/15"
                : "border-[#00E5FF]/35 bg-[#00E5FF]/10 text-[#00E5FF] hover:border-[#00E5FF] hover:bg-[#00E5FF]/20 hover:shadow-[0_0_20px_rgba(0,229,255,0.3)]"
            )}
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Trailer
          </button>
          <MagneticButton>
            <Button
              asChild
              variant="gold"
              size="sm"
              className="h-10 px-5 text-xs uppercase tracking-wider"
            >
              <a href="#contato">Levar o Projeto</a>
            </Button>
          </MagneticButton>
        </div>

        {/* Mobile Actions: Theme Toggle + Menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu de navegação"}
            aria-expanded={mobileOpen}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors cursor-pointer",
              isLightScrolled
                ? "border-slate-900/15 bg-white text-slate-900 hover:border-[#9A5B00]"
                : "border-white/15 bg-white/[0.06] text-white hover:border-[#FFC400] hover:text-[#FFC400]"
            )}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className={cn(
              "fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t px-6 py-8 backdrop-blur-2xl lg:hidden",
              theme === "light"
                ? "border-slate-900/10 bg-[#FAF9F5]/98 text-slate-900"
                : "border-white/10 bg-black/96 text-white"
            )}
          >
            <nav aria-label="Menu mobile" className="flex flex-col gap-2">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className={cn(
                    "flex items-center justify-between rounded-2xl border px-5 py-4 text-lg font-semibold transition-colors",
                    theme === "light"
                      ? "border-slate-900/10 bg-white text-slate-900 hover:border-[#9A5B00]"
                      : "border-white/[0.07] bg-white/[0.03] text-white hover:border-[#FFC400]/40 hover:text-[#FFC400]"
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    className={
                      theme === "light"
                        ? "text-xs text-[#007491]"
                        : "text-xs text-[#00E5FF]"
                    }
                  >
                    →
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="mt-8 flex flex-col gap-3">
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenTrailer();
                }}
                className="w-full"
              >
                <Play className="h-4 w-4 fill-current" />
                Assistir Trailer Oficial
              </Button>
              <Button
                asChild
                variant="gold"
                size="lg"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                <a href="#contato">Quero Levar o Projeto</a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
