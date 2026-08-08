"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import resumeData from "../data/resume.json";
import SectionBackground from "@/components/SectionBackground";

export default function Experience() {
  const experiences = resumeData.experience;

  return (
    <section id="experience" className="py-20 lg:py-24 relative z-10 bg-background/50 overflow-hidden scroll-mt-28">
      {/* Background Grid Pattern */}
      <SectionBackground />
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-primary/80 mb-3 block">
            INDEX 03 — EXPERIENCE
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 inline-flex items-center gap-4">
            <Briefcase className="w-8 h-8 text-primary" />
            Experience
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group block"
            >
              {/* Connection Line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-6 md:left-8 top-24 bottom-[-3rem] w-px bg-border group-hover:bg-primary/50 transition-colors duration-500" />
              )}

              <div className="relative flex flex-col md:flex-row gap-6 p-6 md:p-8 rounded-3xl bg-card border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300">
                {/* Glow behind card on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

                <div className="md:w-1/3 flex flex-col gap-3 relative z-10">
                  <h3 className="text-xl font-bold text-foreground">
                    {exp.role}
                  </h3>
                  <div className="font-semibold text-primary">
                    {exp.company}
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <div className="md:w-2/3 relative z-10">
                  <div className="space-y-3">
                    {exp.highlights.map((highlight, hIndex) => (
                      <motion.div 
                        key={hIndex}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + (hIndex * 0.1), duration: 0.4 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 mt-0.5 text-primary shrink-0 opacity-70" />
                        <p className="text-muted-foreground leading-relaxed">
                          {highlight}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
