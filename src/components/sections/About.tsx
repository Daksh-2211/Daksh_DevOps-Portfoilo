"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import SectionBackground from "@/components/SectionBackground";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-24 relative z-10 bg-background/50 overflow-hidden scroll-mt-28">
      {/* Background Grid Pattern */}
      <SectionBackground />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-primary/80 mb-2 block flex items-center gap-2">
            <span>INDEX 02 — PROFILE</span>
            <span className="h-px w-12 bg-primary/40 inline-block" />
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">About</h2>
        </div>

        {/* 2-Column Desktop Grid (Photo Left 40%, Content Right 60%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Photo Column (40% / 5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-[#0d131e] p-3 shadow-2xl overflow-hidden group">
              {/* Profile Image Frame */}
              <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-muted">
                <Image
                  src="/images/profile.jpg"
                  alt="Bhavsar Daksh — DevOps & Infrastructure Engineer"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                {/* Subtle Image Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Photo Caption Bar */}
              <div className="mt-3 px-3 py-2 bg-white/[0.03] rounded-lg border border-white/5 flex items-center justify-between font-mono text-xs">
                <span className="text-foreground font-semibold tracking-wider">BHAVSAR DAKSH</span>
                <span className="text-emerald-400/90 text-[11px] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  AHMEDABAD, IN
                </span>
              </div>
            </div>
          </motion.div>

          {/* Bio & Content Column (60% / 7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Highlighted Headline */}
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug">
              DevOps &amp; Infrastructure Engineer specializing in production server reliability, automated deployment pipelines, and database operations.
            </h3>

            {/* Bio Paragraphs */}
            <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
              <p>
                With 2+ years of hands-on experience, I focus on maintaining uptime, optimizing system performance, and reducing operational friction across Linux environments and cloud platforms including AWS, Azure, and DigitalOcean.
              </p>
              <p>
                My approach combines proactive monitoring with automated recovery strategies — ensuring applications remain scalable, secure, and resilient under heavy production workloads.
              </p>
            </div>

            {/* Social / Contact Link Chips */}
            <div className="pt-4 flex flex-wrap gap-3">
              <a
                href="https://github.com/Daksh-2211"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/30 text-foreground font-medium text-xs sm:text-sm transition-all duration-200 group"
              >
                <Github className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground/60 group-hover:text-foreground transition-colors" />
              </a>

              <a
                href="https://www.linkedin.com/in/bhavsar-daksh-devops/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/30 text-foreground font-medium text-xs sm:text-sm transition-all duration-200 group"
              >
                <Linkedin className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground/60 group-hover:text-foreground transition-colors" />
              </a>

              <a
                href="mailto:bhavsardaksh07@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-primary/40 bg-primary/10 hover:bg-primary/20 hover:border-primary/60 text-primary font-medium text-xs sm:text-sm transition-all duration-200"
              >
                <Mail className="w-4 h-4" />
                <span>Email me</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
