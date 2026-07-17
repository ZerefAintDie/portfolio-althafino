"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { siGithub } from "simple-icons";
import { PROJECTS, PROJECT_CATEGORY_FILTERS } from "../../lib/projects";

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

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects = useMemo(() => {
    if (activeTab === "all") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeTab);
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-background px-6 py-10 md:py-16">
      <div className="max-w-6xl mx-auto flex flex-col">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="mb-10 text-center">
          <p className="text-xs font-mono tracking-widest text-primary uppercase mb-3">Projects</p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">All Projects</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A broader collection of personal work across data analytics, machine learning, and AI-focused products.
          </p>
          <p className="text-[12px] mt-4 text-rose-400">
            *Some of the projects cannot be previewed due to their confidential data.
          </p>
        </div>

        <div className="inline-flex flex-wrap text-center justify-center bg-neutral-100 p-1.5 rounded-full border border-neutral-200 mb-10 gap-1 mx-auto">
          {PROJECT_CATEGORY_FILTERS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-white text-primary shadow-sm border border-neutral-200"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project) => (
              <article
                key={project.title}
                className="group border border-border rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 bg-white flex flex-col"
              >
                <div className="overflow-hidden h-44 bg-muted">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={400}
                    height={200}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${project.tagColor}`}>
                      {project.tag}
                    </span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="GitHub repo"
                    >
                      <BrandIcon icon={siGithub} size={15} />
                    </a>
                  </div>

                  <h3 className="font-semibold text-foreground text-md leading-snug mb-2">{project.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">{project.desc}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.stack.map((stack) => (
                      <span
                        key={stack}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground"
                      >
                        {stack}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-sm font-medium text-white bg-primary border border-primary rounded-xl px-4 py-2 transition-colors hover:bg-primary/90"
                  >
                    Preview
                    <ExternalLink size={14} />
                  </a>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
