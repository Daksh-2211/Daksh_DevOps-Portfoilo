"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Download } from "lucide-react";
import resumeData from "../data/resume.json";
import SectionBackground from "@/components/SectionBackground";

export default function Hero() {
  const { name, title, summary } = resumeData.personal;
  const [typedTitle, setTypedTitle] = useState("");
  const [isTypingDone, setIsTypingDone] = useState(false);

  useEffect(() => {
    let index = 0;
    const startDelay = setTimeout(() => {
      const interval = setInterval(() => {
        if (index <= title.length) {
          setTypedTitle(title.slice(0, index));
          index++;
        } else {
          setIsTypingDone(true);
          clearInterval(interval);
        }
      }, 35);
      return () => clearInterval(interval);
    }, 400);

    return () => clearTimeout(startDelay);
  }, [title]);

  const scrollToExperience = () => {
    document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center pt-28 pb-20 overflow-hidden z-10 bg-background/50"
    >
      {/* Background Grid Pattern */}
      <SectionBackground />

      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-20 max-w-4xl flex flex-col items-center mx-auto"
      >
        {/* Eyebrow / Role Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-block px-4 py-1.5 mb-6 text-xs sm:text-sm font-mono font-medium border rounded-full text-primary border-primary/30 bg-primary/10 backdrop-blur-sm"
        >
          DevOps &amp; Cloud Infrastructure Specialist
        </motion.div>

        {/* Name Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 text-foreground"
        >
          {name}
        </motion.h1>

        {/* Sub-heading / Role Specs with Terminal Typewriter Animation */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-lg sm:text-xl md:text-2xl font-mono font-medium text-foreground/90 mb-6 max-w-3xl mx-auto leading-relaxed min-h-[3rem] sm:min-h-[2.5rem] flex items-center justify-center flex-wrap gap-x-1"
        >
          <span className="text-primary font-bold mr-1">&gt;</span>
          <span>{typedTitle}</span>
          <span
            className={`inline-block w-2.5 h-5 sm:w-3 sm:h-6 bg-primary ml-1 align-middle ${
              isTypingDone ? "animate-pulse" : "opacity-100"
            }`}
          />
        </motion.h2>

        {/* Summary Intro Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-sm sm:text-base text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed"
        >
          {summary}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={scrollToExperience}
            className="flex items-center gap-2 px-8 py-4 text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20 font-medium w-full sm:w-auto justify-center cursor-pointer"
          >
            <span>View Experience</span>
            <ChevronDown className="w-4 h-4" />
          </button>

          <a
            href="/Daksh_Bhavsar_Master_DevOps_Resume.pdf"
            download="Daksh_Bhavsar_Master_DevOps_Resume.pdf"
            className="flex items-center gap-2 px-8 py-4 text-foreground bg-background border border-border rounded-full hover:bg-accent hover:text-accent-foreground transition-all hover:scale-105 active:scale-95 shadow-sm font-medium w-full sm:w-auto justify-center cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

