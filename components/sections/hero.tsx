"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { siGithub, siInstagram, siTiktok } from "simple-icons/icons";
import { useTypewriter } from "../../lib/hooks";
import { LinkedInIcon } from "../customIcon/LinkedIn"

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

// ─── Hero ─────────────────────────────────────────────────────────────────────
export function Hero() {
  const typeText = useTypewriter([
    "Turning raw data into actionable insights.",
    "Building intelligent AI-driven systems.",
    "Exploring NLP, ML & beyond.",
    "Making sense of complex datasets.",
  ]);

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center relative px-6 pt-10 pb-28 bg-background overflow-hidden"
    >
      {/* Subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#0f766e 1px, transparent 2px), linear-gradient(90deg, #0f766e 1px, transparent 2px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="max-w-3xl mt-4 w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-6 w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white shadow-lg shadow-primary/10 ring-1 ring-border"
        >
          <Image
            src="/profile.jpg"
            alt="Foto Althafino"
            width={128}
            height={128}
            priority
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary border border-primary/30 bg-primary/5 rounded-full px-4 py-1.5 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Open to opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.08] mb-6"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Hi, I&apos;m{" "}
          <span className="text-primary">Althafino</span>.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="text-xl md:text-2xl font-light text-muted-foreground mb-4 h-8 md:h-9"
        >
          <span>{typeText}</span>
          <span className="inline-block w-0.5 h-5 bg-primary ml-1 animate-pulse align-middle" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34 }}
          className="text-base text-muted-foreground max-w-xl mx-auto mb-5 leading-relaxed"
        >
          Undergraduate Data Scientist at{" "}
          <span className="text-foreground font-medium">Universitas Sebelas Maret</span>.
          I build data pipelines, ML models, and AI applications that solve real-world problems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.44 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="px-6 py-3 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary/90 transition-colors"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-border text-foreground text-sm font-semibold rounded-full hover:border-primary hover:text-primary transition-colors"
          >
            Get in Touch
          </a>

        </motion.div>
    {/* Social links */}
      </div>
        <div className="flex items-center mt-4 gap-2 text-sm text-muted-foreground  ">
            <a
            href="https://github.com/ZerefAintDie"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-border rounded-full text-muted-foreground hover:text-foreground hover:border-primary/90 transition-colors"
            aria-label="GitHub"
          >
            <BrandIcon icon={siGithub} size={16} className="text-primary" />
          </a>
          <a
            href="https://linkedin.com/in/althafino"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-border rounded-full text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedInIcon className="text-primary" />
          </a>
          <a
            href="https://instagram.com/althafino_"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-border rounded-full text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
            aria-label="Instagram"
          >
            <BrandIcon icon={siInstagram} size={16} className="text-primary" />
          </a>
          <a
            href="https://www.tiktok.com/@althafino_"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-border rounded-full text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
            aria-label="TikTok"
          >
            <BrandIcon icon={siTiktok} size={16} className="text-primary" />
          </a>
    </div>

      <motion.a
        href="#skills"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 text-muted-foreground hover:text-primary transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown size={20} className="animate-bounce" />
      </motion.a>
    </section>
  );
}