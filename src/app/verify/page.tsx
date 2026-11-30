"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ShieldCheck,
  Search,
  ArrowRight,
  ArrowLeft,
  Award,
  Sparkles,
  QrCode,
} from "lucide-react";

export default function CertificateLookupPage() {
  const router = useRouter();
  const [serial, setSerial] = React.useState("");
  const [error, setError] = React.useState("");

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSerial = serial.trim();
    if (!cleanSerial) {
      setError("Please enter a valid certificate serial number.");
      return;
    }
    setError("");
    router.push(`/verify/${encodeURIComponent(cleanSerial)}`);
  };

  return (
    <div className="container mx-auto max-w-xl px-4 py-16 sm:py-24 space-y-8">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>BACK TO HOME</span>
        </Link>
      </div>

      <div className="rounded-2xl border border-primary/40 bg-card/80 p-8 sm:p-10 backdrop-blur-md shadow-2xl space-y-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-3 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Official Credential Registry</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
            Verify Certificate of Attendance
          </h1>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Enter the unique serial number found at the bottom of your CyberNexus PDF certificate to verify its authenticity.
          </p>
        </div>

        <form onSubmit={handleVerify} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="serial" className="text-xs font-mono font-medium text-foreground">
              Certificate Serial Number
            </label>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="serial"
                placeholder="e.g. CN-2026-XXXX-XXXX"
                value={serial}
                onChange={(e) => {
                  setSerial(e.target.value);
                  if (error) setError("");
                }}
                className="pl-10 font-mono text-sm bg-secondary/30 border-border/70 uppercase"
              />
            </div>
            {error && (
              <p className="text-xs text-destructive font-medium">{error}</p>
            )}
          </div>

          <Button type="submit" size="lg" className="w-full gap-2 font-bold cyber-glow">
            <ShieldCheck className="h-4 w-4" />
            <span>Verify Authentic Certificate</span>
            <ArrowRight className="h-4 w-4 ml-auto" />
          </Button>
        </form>

        <div className="pt-4 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground font-mono">
          <span className="flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5 text-primary" /> Tamper-Proof Cryptographic Verification
          </span>
          <span className="text-[11px] text-primary/80">CyberNexus Club</span>
        </div>
      </div>
    </div>
  );
}
