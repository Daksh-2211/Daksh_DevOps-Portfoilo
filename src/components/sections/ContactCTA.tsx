"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import SectionBackground from "@/components/SectionBackground";

export default function ContactCTA() {
  return (
    <section id="contact" className="py-20 lg:py-24 relative z-10 bg-background/50 overflow-hidden scroll-mt-28">
      {/* Background Grid Pattern */}
      <SectionBackground />

      {/* Decorative Loose Section Outer Corner Brackets */}
      <div className="absolute top-6 left-6 md:top-8 md:left-12 w-6 h-6 border-t-2 border-l-2 border-[#ff6b4a]/70 pointer-events-none" />
      <div className="absolute top-6 right-6 md:top-8 md:right-12 w-6 h-6 border-t-2 border-r-2 border-[#ff6b4a]/70 pointer-events-none" />
      <div className="absolute bottom-6 left-6 md:bottom-8 md:left-12 w-6 h-6 border-b-2 border-l-2 border-[#ff6b4a]/70 pointer-events-none" />
      <div className="absolute bottom-6 right-6 md:bottom-8 md:right-12 w-6 h-6 border-b-2 border-r-2 border-[#ff6b4a]/70 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          {/* Section Index Header */}
          <span className="font-mono text-xs uppercase tracking-widest text-primary/80 block flex items-center justify-center gap-2 mb-3">
            <span className="h-px w-6 bg-primary/40" />
            <span>INDEX 08 — GET IN TOUCH</span>
            <span className="h-px w-6 bg-primary/40" />
          </span>

          {/* Large Headline */}
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground max-w-2xl mx-auto leading-tight">
            Let&apos;s build reliable infrastructure together.
          </h2>

          {/* Subtext */}
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Whether you need production server setup, CI/CD pipeline automation, database performance tuning, or incident response support — feel free to reach out.
          </p>

          {/* Action Buttons: 1 Primary Filled + 2 Plain Text Links */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {/* Primary Filled Button */}
            <a
              href="mailto:bhavsardaksh07@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ff6b4a] hover:bg-[#ff5a36] text-white font-mono text-sm font-bold shadow-lg shadow-[#ff6b4a]/20 transition-all duration-200 hover:scale-105 cursor-pointer"
            >
              <span>Email me</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {/* Plain Text Link 1: LinkedIn */}
            <a
              href="https://www.linkedin.com/in/bhavsar-daksh-devops/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors underline-offset-4 hover:underline inline-flex items-center gap-1.5 py-2 cursor-pointer"
            >
              <FaLinkedin className="w-4 h-4 text-muted-foreground" />
              <span>LinkedIn</span>
            </a>

            {/* Plain Text Link 2: Download résumé */}
            <a
              href="/Daksh_Bhavsar_DevOps_Master_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Daksh_Bhavsar_DevOps_Master_Resume.pdf"
              className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors underline-offset-4 hover:underline inline-flex items-center gap-1.5 py-2 cursor-pointer"
            >
              <Download className="w-4 h-4 text-muted-foreground" />
              <span>Download résumé ↓</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
