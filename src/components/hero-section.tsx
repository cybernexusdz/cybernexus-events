"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Ticket, Sparkles, Terminal } from "lucide-react";

const TRACKS = [
  "Algorithms.",
  "Blockchain.",
  "Git & GitHub.",
  "E-Commerce.",
  "Cybersecurity.",
];

const MARQUEE_ITEMS = [
  "AMBITION",
  "DISCIPLINE",
  "PASSION",
  "ALGORITHMS",
  "BLOCKCHAIN",
  "GIT & GITHUB",
  "E-COMMERCE",
  "CYBERSECURITY",
  "HANDS-ON LABS",
];

export function HeroSection() {
  const [wordIndex, setWordIndex] = React.useState(0);
  const [isTransitioning, setIsTransitioning] = React.useState(false);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % TRACKS.length);
        setIsTransitioning(false);
      }, 250);
    }, 2600);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden pt-4 pb-2 space-y-10">
      {/* Background Atmosphere: Subtle Animated Radial Beam & Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[850px] md:w-[1000px] h-[350px] sm:h-[450px] bg-gradient-to-tr from-primary/15 via-purple-500/10 to-transparent rounded-full blur-[110px] pointer-events-none animate-glow-pulse" />

      {/* Ultra-subtle Binary Background Accents (01 / 10) */}
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden opacity-[0.06] font-mono text-xs sm:text-sm text-primary flex flex-wrap justify-between gap-12 p-8"
        aria-hidden="true"
      >
        <span className="hidden sm:inline">01000011 01011001</span>
        <span>01</span>
        <span className="hidden md:inline">10</span>
        <span>01</span>
        <span className="hidden sm:inline">10</span>
        <span className="hidden lg:inline">01001110 01000101</span>
        <span>10</span>
        <span>01</span>
        <span className="hidden md:inline">10</span>
        <span>01</span>
      </div>

      {/* Main Centered Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 px-4">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 backdrop-blur-md shadow-[0_0_12px_var(--glow-color)] text-xs font-mono font-medium text-primary tracking-wider">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span>IBN KHALDOUN UNIV • TIARET</span>
        </div>

        {/* Large Impactful Centered Headline with Kinetic Word Cycler */}
        <div className="space-y-1">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1] sm:whitespace-nowrap">
            Learn. Build. Master
          </h1>

          <div className="relative flex items-center justify-center h-[1.35em] w-full overflow-hidden mt-1 text-4xl sm:text-5xl md:text-6xl">
            <span
              className={`inline-block font-extrabold tracking-tight leading-[1.2] pb-[0.1em] whitespace-nowrap bg-gradient-to-r from-primary via-cyan-300 to-purple-400 bg-clip-text text-transparent animate-gradient-shift transition-all duration-300 ease-out transform ${
                isTransitioning
                  ? "opacity-0 -translate-y-[110%] blur-sm scale-95"
                  : "opacity-100 translate-y-0 blur-0 scale-100"
              }`}
            >
              {TRACKS[wordIndex]}
            </span>
          </div>
        </div>

        {/* Clean 1-Line Subtitle with clear breathing room */}
        <p className="mt-5 text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed font-sans">
          Official workshops, hands-on sessions, and verified attendance passes by CyberNexus Club.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button
            asChild
            size="lg"
            className="relative group overflow-hidden px-8 py-6 text-sm sm:text-base font-bold cyber-glow"
          >
            <a href="#workshops">
              {/* Shimmer beam sweep on hover */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
              <Terminal className="h-4 w-4 mr-2" />
              <span>Explore Workshops</span>
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="px-8 py-6 text-sm sm:text-base font-semibold border-border/80 bg-card/60 backdrop-blur-md hover:border-primary/50 hover:bg-card/90"
          >
            <Link href="/my-tickets">
              <Ticket className="h-4 w-4 mr-2 text-primary" />
              <span>My Passes</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Animated Bottom Marquee Strip with Left/Right Fade Masks */}
      <div className="relative w-full overflow-hidden border-y border-border/50 bg-card/40 py-3 backdrop-blur-sm group">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm font-mono tracking-widest font-semibold text-muted-foreground/80">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <React.Fragment key={idx}>
              <span className="hover:text-primary transition-colors cursor-default whitespace-nowrap">
                {item}
              </span>
              <span className="text-primary/40 select-none">•</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
