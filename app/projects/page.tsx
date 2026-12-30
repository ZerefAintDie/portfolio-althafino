"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { PROJECTS, PROJECT_CATEGORY_FILTERS } from "../../lib/projects";
import { ProjectCard } from "../../components/shared/ProjectCard";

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
            *Some projects are shown as screenshots because their data is confidential or they are not hosted online.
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
              <ProjectCard key={project.title} project={project} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
