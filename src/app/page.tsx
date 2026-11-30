import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { EventsExplorer } from "@/components/events-explorer";
import { WorkshopSpotlight } from "@/components/workshop-spotlight";
import { StudentTestimonials } from "@/components/testimonials";
import { HomeFaq } from "@/components/home-faq";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Users,
  Award,
  ArrowRight,
  Ticket,
  Terminal,
  CheckCircle2,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // 1. Fetch current session and nearest upcoming published event for the Spotlight banner
  const [session, spotlightEvent] = await Promise.all([
    auth(),
    prisma.event.findFirst({
      where: {
        status: "PUBLISHED",
        endAt: { gte: new Date() },
      },
      orderBy: { startAt: "asc" },
      include: {
        registrations: {
          where: { status: { in: ["REGISTERED", "CHECKED_IN", "WAITLIST"] } },
          select: { id: true, status: true, userId: true },
        },
      },
    }),
  ]);

  const isUserRegisteredForSpotlight = Boolean(
    spotlightEvent &&
    session?.user?.id &&
    spotlightEvent.registrations.some((r) => r.userId === session.user.id && r.status !== "CANCELLED")
  );

  const confirmedRegistrationsCount = spotlightEvent
    ? spotlightEvent.registrations.filter((r) => r.status === "REGISTERED" || r.status === "CHECKED_IN").length
    : 0;

  const formattedSpotlight = spotlightEvent
    ? {
        id: spotlightEvent.id,
        title: spotlightEvent.title,
        description: spotlightEvent.description,
        category: spotlightEvent.category,
        location: spotlightEvent.location,
        posterUrl: spotlightEvent.posterUrl,
        startAt: spotlightEvent.startAt.toISOString(),
        endAt: spotlightEvent.endAt.toISOString(),
        maxCapacity: spotlightEvent.maxCapacity,
        registeredCount: confirmedRegistrationsCount,
        spotsLeft: Math.max(0, spotlightEvent.maxCapacity - confirmedRegistrationsCount),
        isFull: confirmedRegistrationsCount >= spotlightEvent.maxCapacity,
        speakerName: spotlightEvent.speakerName,
        speakerRole: spotlightEvent.speakerRole,
        isRegistered: isUserRegisteredForSpotlight,
      }
    : null;

  // 2. Fetch live club impact statistics from database
  const [totalEvents, totalRegistrations, totalCertificates] = await Promise.all([
    prisma.event.count({
      where: { status: { in: ["PUBLISHED", "COMPLETED"] } },
    }),
    prisma.registration.count({
      where: { status: { in: ["REGISTERED", "CHECKED_IN"] } },
    }),
    prisma.registration.count({
      where: { status: "CHECKED_IN" },
    }),
  ]);

  return (
    <div className="container mx-auto px-4 sm:px-8 py-8 md:py-10 space-y-12">
      {/* 1. Authentic CyberNexus Club Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-b from-card/80 via-card/50 to-background/80 p-6 sm:p-10 md:p-12 shadow-2xl backdrop-blur-xl">
        {/* Slow Animated Ambient Spotlight Glow Behind Headline */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none animate-glow-pulse" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-500/15 rounded-full blur-[100px] pointer-events-none animate-glow-pulse" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column (Editorial & Direct) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-primary tracking-wider">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span>// CYBERNEXUS — IBN KHALDOUN UNIV, TIARET</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.08]">
              Level Up Your{" "}
              <span className="bg-gradient-to-r from-primary via-cyan-300 to-purple-400 bg-clip-text text-transparent animate-gradient-shift">
                Tech Skills.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed">
              Hands-on workshops, coding sessions, and tech events led by passionate students — reserve your seat in one click.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild size="lg" className="cyber-glow font-bold gap-2">
                <a href="#workshops">
                  <span>Browse Workshops</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-border/80 hover:border-primary/50 font-semibold gap-2 bg-card/60">
                <Link href="/my-tickets">
                  <Ticket className="h-4 w-4 text-primary" />
                  <span>My Tickets</span>
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Column (Interactive Club Terminal Visual, NOT static pills) */}
          <div className="lg:col-span-5 animate-float">
            <div className="relative rounded-2xl border border-border/80 bg-[#06111e]/90 p-5 shadow-2xl backdrop-blur-md overflow-hidden group hover:border-primary/60 transition-all duration-300">
              <div className="absolute right-0 top-0 w-36 h-36 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

              {/* Terminal Window Header */}
              <div className="flex items-center justify-between border-b border-border/60 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-[11px] text-muted-foreground/90">
                    cybernexus-shell ~ session.sh
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  LIVE
                </span>
              </div>

              {/* Terminal Body */}
              <div className="space-y-3 font-mono text-xs">
                <div className="text-muted-foreground flex items-center gap-2">
                  <span className="text-primary font-bold">&gt;</span>
                  <span className="text-foreground font-semibold">cybernexus status --campus</span>
                  <span className="animate-blink text-primary">▋</span>
                </div>

                <div className="rounded-xl bg-black/40 p-3.5 space-y-2 border border-border/40 text-[11px]">
                  <div className="flex justify-between items-center text-muted-foreground">
                    <span className="uppercase text-[10px]">CAMPUS</span>
                    <span className="text-foreground font-medium">Ibn Khaldoun Univ • Tiaret</span>
                  </div>
                  <div className="flex justify-between items-center text-muted-foreground">
                    <span className="uppercase text-[10px]">FACULTY</span>
                    <span className="text-foreground font-medium">Dept. Math &amp; Informatique</span>
                  </div>
                  <div className="flex justify-between items-center text-muted-foreground">
                    <span className="uppercase text-[10px]">WORKSHOPS</span>
                    <span className="text-primary font-bold font-mono">
                      {totalEvents} Sessions Hosted
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-muted-foreground">
                    <span className="uppercase text-[10px]">PASS READY</span>
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> Camera-Ready QR Passes
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-muted-foreground/80 pt-1">
                  <span>Student Bureau 2026</span>
                  <span className="text-primary">100% Free Access</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Next Upcoming Workshop Spotlight & Live Countdown */}
      <section aria-label="Upcoming Workshop Spotlight">
        <WorkshopSpotlight event={formattedSpotlight} />
      </section>

      {/* 3. Live Club Impact Stats Strip */}
      <section aria-label="Club Impact Statistics" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="relative rounded-2xl border border-border/60 bg-card/60 p-5 backdrop-blur-sm overflow-hidden flex items-center gap-4 group hover:border-primary/40 transition-all duration-300">
          <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-primary group-hover:scale-105 transition-transform duration-300">
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black font-mono text-foreground">
                {totalEvents}
              </span>
              <span className="text-xs font-mono text-muted-foreground uppercase">
                Workshops
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Hosted build sessions &amp; CTFs
            </p>
          </div>
        </div>

        <div className="relative rounded-2xl border border-border/60 bg-card/60 p-5 backdrop-blur-sm overflow-hidden flex items-center gap-4 group hover:border-primary/40 transition-all duration-300">
          <div className="h-12 w-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 text-cyan-400 group-hover:scale-105 transition-transform duration-300">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black font-mono text-foreground">
                {totalRegistrations}
              </span>
              <span className="text-xs font-mono text-muted-foreground uppercase">
                Registrations
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Seats claimed by university students
            </p>
          </div>
        </div>

        <div className="relative rounded-2xl border border-border/60 bg-card/60 p-5 backdrop-blur-sm overflow-hidden flex items-center gap-4 group hover:border-primary/40 transition-all duration-300">
          <div className="h-12 w-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0 text-purple-400 group-hover:scale-105 transition-transform duration-300">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black font-mono text-foreground">
                {totalCertificates}
              </span>
              <span className="text-xs font-mono text-muted-foreground uppercase">
                Certificates
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Verifiable credentials awarded
            </p>
          </div>
        </div>
      </section>

      {/* 4. Main Discovery: Dual Tabs (Upcoming Workshops vs. Past Workshops & Resources) */}
      <section id="workshops" className="scroll-mt-8" aria-label="Workshops Explorer">
        <EventsExplorer />
      </section>

      {/* 5. Authentic Student Experiences / Testimonials */}
      <StudentTestimonials />

      {/* 6. Compact FAQ & Official Portal Backlink */}
      <section aria-label="FAQ & Club Portal">
        <HomeFaq />
      </section>
    </div>
  );
}
