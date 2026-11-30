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
  ShieldCheck,
  Ticket,
  Calendar,
  Archive,
  Terminal,
  MapPin,
  Mail,
} from "lucide-react";

// Official TikTok Icon SVG
function TikTokIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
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

          {/* Col 3 (Connect & Community - Contact / Campus Info & Socials) - 3 cols on lg */}
          <div className="md:col-span-6 lg:col-span-3 space-y-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
              <span className="h-2 w-0.5 bg-primary rounded-full" />
              Connect &amp; Community
            </h4>

            {/* Campus & Bureau Location */}
            <div className="space-y-1.5 p-3.5 rounded-xl border border-border/60 bg-card/40 text-xs">
              <span className="font-mono text-[10px] uppercase font-bold text-primary flex items-center gap-1.5">
                <MapPin className="h-3 w-3" /> Campus Location
              </span>
              <p className="font-medium text-foreground text-xs leading-snug">
                Dept. Math &amp; Informatique
              </p>
              <p className="text-[11px] text-muted-foreground">
                Université Ibn Khaldoun, Tiaret
              </p>
              <div className="pt-2 border-t border-border/40 mt-2">
                <a
                  href="mailto:cyber.nexus.tiaret@gmail.com"
                  className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline font-mono"
                >
                  <Mail className="h-3 w-3" />
                  <span>Suggest a Workshop / Contact</span>
                </a>
              </div>
            </div>

            {/* Social Icon Links */}
            <div className="space-y-2 pt-1">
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
                  href="https://www.instagram.com/cybernexusdz"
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
                  href="https://www.tiktok.com/@cybernexusdz?lang=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 w-9 rounded-xl border border-border/70 bg-card/60 flex items-center justify-center text-foreground/80 hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all"
                  title="TikTok @cybernexus.dz"
                  aria-label="TikTok"
                >
                  <TikTokIcon className="h-4 w-4" />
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

          <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground/80">
            <span className="text-foreground/90 font-medium">Ambition • Discipline • Passion</span>
            <span className="text-primary">•</span>
            <span>Université Ibn Khaldoun, Tiaret</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
