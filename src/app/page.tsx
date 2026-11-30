import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { EventsExplorer } from "@/components/events-explorer";
import { WorkshopSpotlight } from "@/components/workshop-spotlight";
import { HeroSection } from "@/components/hero-section";
import { HomeFaq } from "@/components/home-faq";
import { Calendar, Users, Award } from "lucide-react";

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
    <div className="container mx-auto px-4 sm:px-8 py-6 md:py-8 space-y-12">
      {/* 1. Centered High-Craft Animated CyberNexus Hero Section */}
      <HeroSection />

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

      {/* 5. Compact FAQ & Official Portal Backlink */}
      <section aria-label="FAQ & Club Portal">
        <HomeFaq />
      </section>
    </div>
  );
}
