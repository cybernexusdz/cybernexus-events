"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo } from "@/components/brand-logo";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Github,
  Instagram,
  Facebook,
  ExternalLink,
  Globe,
  ShieldCheck,
  Ticket,
  Calendar,
  Archive,
  ArrowRight,
  Terminal,
} from "lucide-react";

// Discord Icon SVG
function DiscordIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export function Footer() {
  const router = useRouter();
  const [serialInput, setSerialInput] = React.useState("");

  const handleQuickVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (serialInput.trim()) {
      router.push(`/verify/${encodeURIComponent(serialInput.trim())}`);
    } else {
      router.push("/verify");
    }
  };

  return (
    <footer className="border-t border-border/60 bg-gradient-to-b from-card/40 via-background to-background text-muted-foreground transition-colors duration-300">
      {/* 3-Column Main Footer Area */}
      <div className="container mx-auto px-4 sm:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Col 1 (Brand & Identity) - 5 cols on lg */}
          <div className="md:col-span-12 lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <Link href="/" className="inline-block hover:opacity-90 transition-opacity">
                <BrandLogo variant="full" className="h-7 w-auto text-primary" />
              </Link>
              <Badge variant="cyber" className="text-[10px] font-mono px-2 py-0.5">
                EVENTS
              </Badge>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground tracking-wide">
                Ambition • Discipline • Passion
              </p>
              <p className="text-xs font-mono text-primary font-medium flex items-center gap-1.5">
                <Terminal className="h-3 w-3" /> University Tech Club — Tiaret
              </p>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
              Hands-on technical workshops, competitive hackathons, and verifiable attendance certificates designed for university students.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Active Academic Season 2026
              </span>
            </div>
          </div>

          {/* Col 2 (Platform Links & Certificate Lookup) - 4 cols on lg */}
          <div className="md:col-span-6 lg:col-span-4 space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
              <span className="h-2 w-0.5 bg-primary rounded-full" />
              Platform
            </h4>

            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 hover:text-primary transition-colors py-0.5"
                >
                  <Calendar className="h-3.5 w-3.5 text-primary/70" />
                  <span>Workshops &amp; Events</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/my-tickets"
                  className="inline-flex items-center gap-2 hover:text-primary transition-colors py-0.5"
                >
                  <Ticket className="h-3.5 w-3.5 text-primary/70" />
                  <span>My Ticket Passes</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 hover:text-primary transition-colors py-0.5"
                >
                  <Archive className="h-3.5 w-3.5 text-primary/70" />
                  <span>Past Workshops &amp; Resources</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/verify"
                  className="inline-flex items-center gap-2 hover:text-primary transition-colors py-0.5"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-primary/70" />
                  <span>Verify Certificate</span>
                </Link>
              </li>
            </ul>

            {/* Quick Certificate Serial Input */}
            <div className="pt-2">
              <form onSubmit={handleQuickVerify} className="space-y-1.5">
                <span className="text-[11px] font-mono text-muted-foreground block">
                  Quick Certificate Verification:
                </span>
                <div className="flex items-center gap-1.5 max-w-xs">
                  <Input
                    placeholder="CN-2026-..."
                    value={serialInput}
                    onChange={(e) => setSerialInput(e.target.value)}
                    className="h-8 text-xs font-mono bg-card/60 border-border/70 uppercase"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    variant="outline"
                    className="h-8 px-3 text-xs border-primary/40 text-primary hover:bg-primary/10 shrink-0"
                  >
                    Verify
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Col 3 (Connect & Community) - 3 cols on lg */}
          <div className="md:col-span-6 lg:col-span-3 space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
              <span className="h-2 w-0.5 bg-primary rounded-full" />
              Connect &amp; Community
            </h4>

            {/* Main Club Portal */}
            <div className="space-y-2">
              <a
                href="https://cybernexusdz.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-2.5 rounded-xl border border-border/70 bg-card/50 hover:border-primary/50 hover:bg-card/80 transition-all text-xs"
              >
                <div className="flex items-center gap-2 text-foreground font-medium group-hover:text-primary transition-colors">
                  <Globe className="h-3.5 w-3.5 text-primary" />
                  <span>Official Club Portal</span>
                </div>
                <ExternalLink className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            </div>

            {/* Social Icon Links */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-mono text-muted-foreground block">
                Follow Club Channels:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/cybernexusdz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 w-9 rounded-xl border border-border/70 bg-card/60 flex items-center justify-center text-foreground/80 hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all"
                  title="GitHub @cybernexusdz"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>

                <a
                  href="https://instagram.com/cybernexus.dz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 w-9 rounded-xl border border-border/70 bg-card/60 flex items-center justify-center text-foreground/80 hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all"
                  title="Instagram @cybernexus.dz"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>

                <a
                  href="https://facebook.com/cybernexusdz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 w-9 rounded-xl border border-border/70 bg-card/60 flex items-center justify-center text-foreground/80 hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all"
                  title="Facebook @cybernexusdz"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>

                <a
                  href="https://discord.gg/cybernexus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 w-9 rounded-xl border border-border/70 bg-card/60 flex items-center justify-center text-foreground/80 hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all"
                  title="Discord Community"
                  aria-label="Discord"
                >
                  <DiscordIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Status Bar */}
      <div className="border-t border-border/50 py-5 bg-black/20 text-xs">
        <div className="container mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="font-mono text-[11px] text-muted-foreground">
            © 2026 CyberNexus Club. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-[11px] font-mono text-muted-foreground/80">
            <span>Built by &amp; for Students</span>
            <span>•</span>
            <span className="text-primary/90 font-medium">Dual Cyber Theme (Cyan/Purple)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
