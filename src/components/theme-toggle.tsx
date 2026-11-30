"use client";

import * as React from "react";
import { useTheme } from "./providers";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`relative h-9 w-9 rounded-xl border border-border/80 bg-card/70 hover:border-primary/60 hover:bg-card flex items-center justify-center transition-all duration-300 group focus:outline-none focus-visible:ring-1 focus-visible:ring-primary shadow-sm overflow-hidden ${className}`}
      title={theme === "cyan" ? "Switch to Purple accent theme" : "Switch to Cyan accent theme"}
      aria-label="Switch accent color"
    >
      {/* Background ambient glow matching current active accent */}
      <div
        className={`absolute inset-0 opacity-25 blur-sm transition-colors duration-500 ${
          theme === "cyan" ? "bg-cyan-400" : "bg-purple-500"
        }`}
      />

      {/* Rotating Dual-Tone Cyber Orb */}
      <div
        className={`relative h-5 w-5 rounded-full p-0.5 border transition-all duration-500 flex items-center justify-center group-hover:scale-110 ${
          theme === "cyan"
            ? "border-cyan-400/80 shadow-[0_0_10px_rgba(34,211,238,0.55)] rotate-0"
            : "border-purple-400/80 shadow-[0_0_10px_rgba(232,121,249,0.55)] rotate-180"
        }`}
      >
        {/* Inner Dual-Hemisphere / Gradient Core */}
        <div
          className={`h-full w-full rounded-full transition-all duration-500 bg-gradient-to-tr ${
            theme === "cyan"
              ? "from-cyan-400 via-cyan-300 to-sky-200"
              : "from-purple-500 via-fuchsia-400 to-pink-300"
          }`}
        />
        {/* Center tiny cyber core */}
        <div className="absolute h-1.5 w-1.5 rounded-full bg-black/60 backdrop-blur-sm" />
      </div>
    </button>
  );
}
