"use client";

import { motion } from "framer-motion";
import { ChevronDown, Download } from "lucide-react";
import resumeData from "../data/resume.json";

export default function Hero() {
  const { name, title, summary } = resumeData.personal;

  const scrollToExperience = () => {
    document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
  };



  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center pt-20 pb-32 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 max-w-4xl"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-block px-4 py-1.5 mb-6 text-sm font-medium border rounded-full text-muted-foreground border-border bg-background/50 backdrop-blur-sm"
        >
          Available for remote opportunities worldwide
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/60"
        >
          {name}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-xl md:text-2xl font-medium text-muted-foreground mb-8 max-w-2xl mx-auto"
        >
          {title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-base text-muted-foreground/80 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          {summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={scrollToExperience}
            className="flex items-center gap-2 px-8 py-4 text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20 font-medium w-full sm:w-auto justify-center"
          >
            View Experience
            <ChevronDown className="w-4 h-4" />
          </button>
          
          <a
            href="/Daksh_Resume.pdf"
            download
            className="flex items-center gap-2 px-8 py-4 text-foreground bg-background border border-border rounded-full hover:bg-accent hover:text-accent-foreground transition-all hover:scale-105 active:scale-95 shadow-sm font-medium w-full sm:w-auto justify-center"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator code below */}
    </section>
  );
}
