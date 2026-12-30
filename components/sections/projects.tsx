'use client';

import Link from "next/link";
import { FadeIn } from "./fadeIn";
import { PROJECTS } from "../../lib/projects";
import { ProjectCard } from "../shared/ProjectCard";
import { ExternalLink } from "lucide-react";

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
              <ProjectCard project={p} />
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