"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SKILLS_DATA, SKILLS_LIST } from "../../lib/data";

export function Skills() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredSkills = activeTab === "all" 
    ? SKILLS_LIST 
    : SKILLS_LIST.filter((s) => s.category === activeTab);

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-xs font-mono tracking-widest text-primary uppercase mb-3">Skills</p>
        <h2 className="text-4xl font-bold mb-4 tracking-tight text-neutral-900">
          Skills & Tools
        </h2>
        <p className="text-neutral-500 mb-12">
          Turning data into insights, one line of code at a time.
        </p>

        {/* Tab Filter */}
        <div className="inline-flex flex-wrap justify-center bg-neutral-100 p-1.5 rounded-full border border-neutral-200 mb-12 gap-1">
          {SKILLS_DATA.map((tab) => (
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

        {/* Container Grid dengan min-height untuk stabilitas */}
        <div className="min-h-[400px] w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab} 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6"
            >
              {filteredSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-neutral-50 border border-neutral-100 hover:border-primary/80 hover:shadow-sm transition-all"
                >
                  <div className="w-11 h-11 relative">
                    <Image 
                      src={`/icons/${skill.slug}.svg`} 
                      alt={skill.name} 
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[10px] text-neutral-600 uppercase tracking-wider font-semibold text-center">
                    {skill.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}