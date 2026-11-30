"use client";

import * as React from "react";
import { useTheme } from "./providers";

interface ThemeToggleProps {
  className?: string;
  showDivider?: boolean;
}

export function ThemeToggle({ className = "", showDivider = true }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const [isGlitching, setIsGlitching] = React.useState(false);

  const handleToggle = () => {
    setIsGlitching(true);
    toggleTheme();
    setTimeout(() => {
      setIsGlitching(false);
    }, 280);
  };

  const isCyan = theme === "cyan";

  return (
    <div className="flex items-center gap-3">
      {showDivider && (
        <div
          className="h-6 w-px bg-current opacity-20 hidden md:block"
          aria-hidden="true"
        />
      )}

      <button
        type="button"
        onClick={handleToggle}
        className={`relative h-10 w-10 rounded-xl border bg-card/80 backdrop-blur-md transition-all duration-300 flex flex-col items-center justify-center select-none group focus:outline-none focus-visible:ring-1 focus-visible:ring-primary overflow-hidden ${
          isCyan
            ? "border-cyan-500/40 hover:border-cyan-400 hover:shadow-[0_0_18px_rgba(34,211,238,0.35)]"
            : "border-purple-500/40 hover:border-purple-400 hover:shadow-[0_0_18px_rgba(232,121,249,0.35)]"
        } ${className}`}
        aria-label={`Switch theme (currently ${isCyan ? "Cyan 01/10" : "Purple 10/01"})`}
        title={`Switch accent color (Current: ${isCyan ? "Cyan" : "Purple"})`}
      >
        {/* Ambient background glow on hover */}
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-25 blur-md transition-opacity duration-300 pointer-events-none ${
            isCyan ? "bg-cyan-400" : "bg-purple-500"
          }`}
        />

        {/* Subtle Cyber Corner Highlights */}
        <span
          className={`absolute top-0 left-0 w-1.5 h-1.5 border-t border-l transition-colors duration-300 ${
            isCyan ? "border-cyan-400/70" : "border-purple-400/70"
          }`}
        />
        <span
          className={`absolute top-0 right-0 w-1.5 h-1.5 border-t border-r transition-colors duration-300 ${
            isCyan ? "border-cyan-400/70" : "border-purple-400/70"
          }`}
        />
        <span
          className={`absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l transition-colors duration-300 ${
            isCyan ? "border-cyan-400/70" : "border-purple-400/70"
          }`}
        />
        <span
          className={`absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r transition-colors duration-300 ${
            isCyan ? "border-cyan-400/70" : "border-purple-400/70"
          }`}
        />

        {/* Stacked Binary Digits: 01 over 10 (or 10 over 01) with smooth micro-glitch flip */}
        <div
          className={`relative z-10 flex flex-col items-center justify-center font-mono font-bold text-[11px] leading-[1.05] tracking-wider transition-all duration-300 ${
            isGlitching
              ? "scale-75 opacity-30 blur-[1px] rotate-180"
              : "scale-100 opacity-100 blur-0 rotate-0"
          } ${
            isCyan
              ? "text-cyan-400 group-hover:text-cyan-300 text-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
              : "text-purple-400 group-hover:text-purple-300 text-shadow-[0_0_8px_rgba(232,121,249,0.5)]"
          }`}
        >
          <span>{isCyan ? "01" : "10"}</span>
          <span>{isCyan ? "10" : "01"}</span>
        </div>

        {/* Scanline sweep on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
        </div>
      </button>
    </div>
  );
}
