import * as React from "react";
import { MessageSquare, Star, Quote, Terminal, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const TESTIMONIALS = [
  {
    name: "Rayane M.",
    track: "L3 SI",
    specialty: "Systèmes d'Information",
    workshop: "Git & Team Collaboration",
    quote:
      "The Git and collaboration workshop gave me the confidence to contribute to open-source and work in real software teams. Everything was 100% hands-on with real repositories.",
    rating: 5,
  },
  {
    name: "Ines K.",
    track: "M1 IIS",
    specialty: "Ingénierie de l'Info & Systèmes",
    workshop: "Algorithms & Competitive Dev",
    quote:
      "CyberNexus problem-solving sessions transformed how I approach algorithmic challenges. The lab atmosphere and peer code reviews make learning genuinely exciting.",
    rating: 5,
  },
  {
    name: "Mehdi B.",
    track: "M2 GL",
    specialty: "Génie Logiciel",
    workshop: "Cloud & Secure Dev Practices",
    quote:
      "From containerization to secure coding patterns, the practical depth in CyberNexus sessions goes far beyond traditional classroom theory. The verified certificates are a huge plus.",
    rating: 5,
  },
];

export function StudentTestimonials() {
  return (
    <section aria-label="Student Testimonials" className="pt-4 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-border/60 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase font-bold text-primary mb-1">
            <Terminal className="h-3.5 w-3.5" />
            <span>STUDENT EXPERIENCES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
            Built by Students, Loved by Attendees
          </h2>
        </div>
        <p className="text-xs font-mono text-muted-foreground sm:text-right max-w-xs">
          Feedback from university sessions at Ibn Khaldoun Univ, Tiaret
        </p>
      </div>

      {/* 3 Authentic Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {TESTIMONIALS.map((item, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-border/70 bg-card/60 p-5 backdrop-blur-md flex flex-col justify-between space-y-4 hover:border-primary/50 transition-all duration-300 group relative overflow-hidden"
          >
            <div className="absolute right-0 top-0 w-28 h-28 bg-primary/5 rounded-full blur-xl pointer-events-none" />

            <div className="space-y-3 relative z-10">
              {/* Star Rating & Workshop Tag */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Badge variant="outline" className="text-[10px] font-mono border-primary/30 text-primary">
                  {item.workshop}
                </Badge>
              </div>

              {/* Quote */}
              <p className="text-xs text-muted-foreground leading-relaxed italic">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            {/* Author Footer */}
            <div className="pt-3 border-t border-border/50 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center font-mono text-xs font-bold text-primary">
                  {item.name.slice(0, 2)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-foreground leading-tight">
                    {item.name}
                  </h4>
                  <p className="text-[10px] text-muted-foreground">
                    {item.specialty}
                  </p>
                </div>
              </div>
              <Badge variant="secondary" className="font-mono text-[10px] px-2 py-0.5">
                {item.track}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
