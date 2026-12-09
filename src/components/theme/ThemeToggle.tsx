"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function ThemeToggle({
  className,
  showLabel = false,
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Ativar modo escuro" : "Ativar modo claro"}
      title={isLight ? "Mudar para modo escuro" : "Mudar para modo claro"}
      className={cn(
        "theme-toggle-btn inline-flex items-center justify-center gap-2 rounded-full border transition-all duration-300 cursor-pointer",
        showLabel ? "h-10 px-3.5 text-xs font-semibold" : "h-10 w-10",
        isLight
          ? "border-slate-900/15 bg-white text-slate-900 shadow-sm hover:border-[#B47800] hover:bg-[#FFF9E6]"
          : "border-white/15 bg-white/[0.06] text-[#FFC400] hover:border-[#FFC400]/60 hover:bg-[#FFC400]/15",
        className
      )}
    >
      {isLight ? (
        <>
          <Moon className="h-4 w-4 text-slate-800" />
          {showLabel && <span>Escuro</span>}
        </>
      ) : (
        <>
          <Sun className="h-4 w-4 text-[#FFC400]" />
          {showLabel && <span>Claro</span>}
        </>
      )}
    </button>
  );
}
