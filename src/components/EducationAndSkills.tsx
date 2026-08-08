"use client";

import { motion } from "framer-motion";
import { GraduationCap, Code2, Globe } from "lucide-react";
import resumeData from "../data/resume.json";
import SectionBackground from "@/components/SectionBackground";

export default function EducationAndSkills() {
  const { education, skills, languages } = resumeData;

  return (
    <section id="education-skills" className="py-20 lg:py-24 relative z-10 bg-background/50 overflow-hidden scroll-mt-28">
      {/* Background Grid Pattern */}
      <SectionBackground />
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12 text-center sm:text-left">
          <span className="font-mono text-xs uppercase tracking-widest text-primary/80 mb-3 block">
            INDEX 07 — EDUCATION &amp; SKILLS
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-12">
        
        {/* Education Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col h-full"
        >
          <div className="mb-12">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 inline-flex items-center gap-4">
              <span className="p-3 bg-primary/10 rounded-xl text-primary"><GraduationCap className="w-6 h-6" /></span>
              Education
            </h2>
          </div>

          <div className="flex-1 relative space-y-8 pl-6 before:absolute before:inset-y-0 before:left-[11px] before:w-0.5 before:bg-gradient-to-b before:from-primary/50 before:via-border before:to-transparent">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative group block"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[30px] top-6 w-3 h-3 rounded-full bg-background border-2 border-primary ring-4 ring-background group-hover:scale-150 group-hover:bg-primary transition-all duration-300 z-10" />
                
                {/* Content Card with Hover Glow */}
                <div className="relative p-6 rounded-2xl bg-card border border-border/50 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-primary/30 group-hover:-translate-y-1 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  <div className="relative z-10">
                    <h3 className="font-bold text-foreground text-lg mb-2 leading-snug">{edu.degree}</h3>
                    <p className="text-muted-foreground font-medium text-sm mb-4 leading-relaxed">{edu.institution}</p>
                    {edu.duration && (
                      <span className="inline-flex items-center text-xs font-semibold text-primary/80 bg-primary/10 px-3 py-1.5 rounded-full ring-1 ring-inset ring-primary/20">{edu.duration}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills & Languages Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col h-full"
        >
          {/* Skills Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-8 inline-flex items-center gap-4">
              <span className="p-3 bg-primary/10 rounded-xl text-primary"><Code2 className="w-6 h-6" /></span>
              Skills & Expertise
            </h2>
            
            <motion.div 
              className="flex flex-wrap gap-3"
              variants={{
                show: { transition: { staggerChildren: 0.1 } }
              }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, scale: 0.8, y: 10 },
                    show: { opacity: 1, scale: 1, y: 0 }
                  }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2.5 bg-card/80 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground text-foreground font-medium rounded-xl border border-border/60 shadow-sm transition-colors duration-300 cursor-default select-none"
                >
                  {skill}
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Languages Section */}
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-8 inline-flex items-center gap-4">
              <span className="p-3 bg-muted/50 rounded-xl text-foreground/70"><Globe className="w-6 h-6" /></span>
              Languages
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {languages.map((lang, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group relative p-5 rounded-2xl bg-card border border-border/50 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10 flex flex-col gap-1.5">
                    <span className="font-bold text-lg">{lang.language}</span>
                    <span className="text-sm font-medium text-muted-foreground">{lang.proficiency}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
  );
}
