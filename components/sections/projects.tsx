'use client';

import Image from "next/image";
import Link from "next/link";
import { siGithub } from "simple-icons";
import { FadeIn } from "./fadeIn";
import { PROJECTS } from "../../lib/projects";
import { ExternalLink } from "lucide-react";

// ─── Projects ─────────────────────────────────────────────────────────────────
function BrandIcon({
  icon,
  size = 16,
  className = "",
}: {
  icon: { path: string; title: string };
  size?: number;
  className?: string;
}) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-mono tracking-widest text-primary uppercase mb-3">Work</p>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Selected Projects
          </h2>
          <p className="text-muted-foreground max-w-lg mb-14">
            A curated selection of projects I&apos;ve built in data science, NLP, and AI.
          </p>
        </FadeIn>

        {/* Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.slice(0, 3).map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.1}>
              <article className="group border border-border rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 bg-white flex flex-col">
                <div className="overflow-hidden h-44 bg-muted">
                  <Image
                    src={p.image}
                    alt={p.title}
                    width={400}
                    height={200}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${p.tagColor}`}>
                      {p.tag}
                    </span>
                    <div className="flex gap-2">
                      <a
                        href={p.github}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="GitHub repo"
                      >
                        <BrandIcon icon={siGithub} size={15} />
                      </a>

                    </div>
                  </div>

                  <h3 className="font-semibold text-foreground text-md leading-snug mb-2">{p.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-2 flex-1">{p.desc}</p>
                    

                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <a
                        href={p.demo}
                        className="text-primary mt-5 hover:text-primary transition-colors"
                        aria-label="Live demo"
                    >
                        <div className="text-center text-sm font-medium text-white bg-primary border border-primary rounded-xl px-4 py-2 transition-colors hover:bg-primary/90">Live Demo</div>
                    </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div className="mt-12 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center px-6 py-3 gap-2 text-black text-sm font-medium  hover:text-primary transition-colors"
            >
              View all projects
              <ExternalLink size={14} />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}