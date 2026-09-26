"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import resumeData from "../data/resume.json";
import SectionBackground from "@/components/SectionBackground";

export default function Experience() {
  const experiences = resumeData.experience;
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 75%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="py-20 lg:py-24 relative z-10 bg-background/50 overflow-hidden scroll-mt-28">
      {/* Background Grid Pattern */}
      <SectionBackground />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:text-left"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-primary/80 mb-3 block">
            INDEX 03 — EXPERIENCE &amp; ROADMAP
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 inline-flex items-center gap-4">
            <Briefcase className="w-8 h-8 text-primary" />
            Experience
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto md:mx-0" />
        </motion.div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative pl-6 sm:pl-10 space-y-12">
          {/* Static Background Guide Line */}
          <div className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-0.5 bg-border/60 rounded-full" />

          {/* Animated Progressive Filling Line */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary via-emerald-400 to-cyan-500 origin-top rounded-full shadow-[0_0_12px_rgba(16,185,129,0.5)]"
          />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Timeline Animated Node / Marker */}
              <div className="absolute -left-[1.95rem] sm:-left-[3.15rem] top-6 z-20 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.15 }}
                  className="relative flex items-center justify-center w-7 h-7 rounded-full bg-background border-2 border-primary shadow-[0_0_15px_rgba(16,185,129,0.4)] group-hover:scale-125 group-hover:border-emerald-400 transition-all duration-300"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-primary group-hover:bg-emerald-400 transition-colors" />
                  <span className="absolute -inset-1 rounded-full bg-primary/20 animate-ping opacity-75" />
                </motion.div>
              </div>

              {/* Experience Card */}
              <motion.div
                whileHover={{ y: -4, borderColor: "rgba(16, 185, 129, 0.4)" }}
                className="relative flex flex-col md:flex-row gap-6 p-6 sm:p-8 rounded-3xl bg-card/90 backdrop-blur-md border border-border/60 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Ambient Card Top Edge Accent Line */}
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Left Column: Role & Metadata */}
                <div className="md:w-1/3 flex flex-col gap-3 relative z-10">
                  <div className="inline-block px-3 py-1 text-xs font-mono font-semibold rounded-full bg-primary/10 text-primary border border-primary/20 w-fit">
                    PRESENT ROLE
                  </div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {exp.role}
                  </h3>
                  <div className="font-semibold text-primary/90 font-mono text-sm">
                    {exp.company}
                  </div>

                  <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mt-2 font-mono">
                    <Calendar className="w-4 h-4 text-primary shrink-0" />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground font-mono">
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Right Column: Key Highlights */}
                <div className="md:w-2/3 relative z-10 flex flex-col justify-center">
                  <div className="space-y-3.5">
                    {exp.highlights.map((highlight, hIndex) => (
                      <motion.div
                        key={hIndex}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + hIndex * 0.08, duration: 0.4 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 mt-0.5 text-primary shrink-0" />
                        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                          {highlight}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
