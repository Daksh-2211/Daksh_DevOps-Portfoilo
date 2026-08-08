"use client";

import { motion } from "framer-motion";
import { stackCategories, focusAreas, StackCategory, FocusArea } from "@/data/stack";
import SectionBackground from "@/components/SectionBackground";

// --- Category Card Component with Corner Brackets ---
function CategoryCard({ category, index }: { category: StackCategory; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 p-6 sm:p-7 shadow-lg hover:shadow-2xl hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
    >
      {/* Decorative Corner Brackets */}
      <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-primary/50 group-hover:w-5 group-hover:h-5 group-hover:border-primary transition-all duration-300 pointer-events-none rounded-tl-sm" />
      <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-primary/50 group-hover:w-5 group-hover:h-5 group-hover:border-primary transition-all duration-300 pointer-events-none rounded-br-sm" />

      <div>
        {/* Category Title */}
        <h3 className="text-lg font-bold text-foreground mb-4 tracking-tight group-hover:text-primary transition-colors duration-200">
          {category.title}
        </h3>

        {/* Outlined Tag Chips */}
        <div className="flex flex-wrap gap-2">
          {category.items.map((item, itemIdx) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 + itemIdx * 0.02 }}
              whileHover={{ scale: 1.05 }}
              className="font-mono text-xs text-muted-foreground/90 px-3 py-1.5 rounded-md border border-white/15 hover:border-primary/40 hover:text-foreground hover:bg-white/[0.04] transition-all duration-200 cursor-default select-none"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// --- Focus Area Item Component ---
function FocusItem({ area, index }: { area: FocusArea; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="border-l-2 border-primary pl-4 py-1.5 group hover:border-primary/80 transition-colors duration-200"
    >
      <span className="font-mono text-xs font-semibold tracking-wider text-primary mb-2 block uppercase">
        FOCUS — {area.index}
      </span>
      <h4 className="text-base sm:text-lg font-bold text-foreground leading-snug group-hover:text-primary transition-colors duration-200">
        {area.label}
      </h4>
    </motion.div>
  );
}

// --- Main Stack & Focus Section Component ---
export default function StackFocus() {
  return (
    <section id="stack-focus" className="py-20 lg:py-24 relative z-10 bg-background/50 overflow-hidden scroll-mt-28">
      {/* Background Grid Pattern */}
      <SectionBackground />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-primary/80 mb-3 block flex items-center justify-center gap-2">
            <span className="h-px w-6 bg-primary/40" />
            <span>INDEX 06 — TOOLKIT &amp; FOCUS</span>
            <span className="h-px w-6 bg-primary/40" />
          </span>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 inline-flex items-center gap-3">
            Stack &amp; focus
          </h2>

          <p className="text-muted-foreground text-base max-w-2xl mx-auto leading-relaxed mt-2">
            Production-tested technologies across cloud platforms, orchestration, CI/CD pipelines, and observability.
          </p>

          {/* Animated Underline Bar */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="h-1 w-20 bg-primary rounded-full mx-auto mt-6 origin-left"
          />
        </motion.div>

        {/* 3-Column Categorized Tag Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {stackCategories.map((category, index) => (
            <CategoryCard key={category.title} category={category} index={index} />
          ))}
        </div>

        {/* Focus Areas Row */}
        <div className="mt-20 pt-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {focusAreas.map((area, index) => (
            <FocusItem key={area.index} area={area} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
