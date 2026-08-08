"use client";

import { motion } from "framer-motion";
import SectionBackground from "@/components/SectionBackground";

export default function LetsConnectSpacer() {
  return (
    <section className="relative h-[140px] sm:h-[180px] w-full bg-background/50 overflow-hidden flex items-start justify-center pt-6 sm:pt-8 select-none z-10">
      {/* Background Grid Pattern */}
      <SectionBackground />

      {/* Decorative L-shaped Corner Brackets at Spacer Top Corners */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.4 }}
        className="absolute top-4 left-6 sm:top-6 sm:left-12 w-5 h-5 border-t-2 border-l-2 border-[#ff6b4a]/70 pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.4 }}
        className="absolute top-4 right-6 sm:top-6 sm:right-12 w-5 h-5 border-t-2 border-r-2 border-[#ff6b4a]/70 pointer-events-none"
      />

      {/* Static Centered LET'S CONNECT Status Pill */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-md shadow-md z-10"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
        <span className="font-mono text-xs font-semibold text-emerald-400 tracking-wider uppercase">
          LET&apos;S CONNECT
        </span>
      </motion.div>
    </section>
  );
}
