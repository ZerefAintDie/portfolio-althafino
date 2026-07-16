"use client";
import { motion } from "motion/react";

export function Marquee({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex overflow-hidden w-full">
      <motion.div
        className="flex gap-4"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
      >
        {children}
        {children} {/* Duplikat untuk efek seamless */}
      </motion.div>
    </div>
  );
}