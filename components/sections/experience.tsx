'use client';

import { MapPin } from "lucide-react";
import { FadeIn } from "./fadeIn";
import { TIMELINE } from "../../lib/data";

// ─── Experience & Education ───────────────────────────────────────────────────
export function Experience() {
  return (
    <section id="experience" className="py-28 px-6 bg-background relative overflow-hidden">

      {/* Subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#0f766e 1px, transparent 2px), linear-gradient(90deg, #0f766e 1px, transparent 2px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="max-w-3xl mx-auto">
        <FadeIn>
        <div className="text-center">
          <p className="text-xs font-mono tracking-widest text-primary uppercase mb-3">Journey</p>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Experience & Education
          </h2>
          <p className="text-muted-foreground mb-14">
            Building expertise one project at a time.
          </p>
        </div>
        </FadeIn>

        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-border" />

          <div className="flex flex-col gap-10">
            {TIMELINE.map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="flex gap-6">
                    <div className="shrink-0 relative z-10">
                      <div className="w-8 h-8 rounded-full bg-white border-2 border-primary flex items-center justify-center">
                        <Icon size={14} className="text-primary" />
                      </div>
                    </div>
                    <div className="pt-0.5 pb-2">
                      <span className="text-xs font-mono text-muted-foreground">{item.period}</span>
                      <h3 className="font-semibold text-foreground mt-1 mb-0.5">{item.title}</h3>
                      <div className="flex items-center gap-1.5 text-sm text-primary font-medium mb-1">
                        <span>{item.org}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                        <MapPin size={10} />
                        <span>{item.location}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}