"use client";

import { useState, useEffect } from "react";
import { Globe, Clock, MessageSquare } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import SectionBackground from "@/components/SectionBackground";

export default function Footer() {
  const [mounted, setMounted] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const timerId = setTimeout(() => setMounted(true), 0);
    const updateClock = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now);
      setCurrentTime(formatted);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => {
      clearTimeout(timerId);
      clearInterval(interval);
    };
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <footer className="relative bg-background/50 border-t border-border min-h-screen py-10 sm:py-14 overflow-hidden z-10 flex flex-col justify-between">
        {/* Background Grid Pattern */}
        <SectionBackground />

        {/* Giant Background Wordmark */}
        <div className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 text-[clamp(2.5rem,8.5vw,9.5rem)] font-black tracking-tighter text-foreground opacity-[0.03] select-none pointer-events-none whitespace-nowrap z-0">
          BHAVSAR DAKSH
        </div>

        {/* Centered Content Container */}
        <div className="flex-1 flex flex-col justify-center relative z-10 max-w-6xl w-full mx-auto px-6 my-auto">
          {/* 3-Column Desktop Grid with Tightened Column Gap */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
            {/* Left Block — CTA & Email (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff6b4a] mb-1.5 block">
                  LET&apos;S COLLABORATE
                </span>

                <a
                  href="mailto:bhavsardaksh07@gmail.com"
                  className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-foreground hover:text-[#ff6b4a] transition-colors duration-200 block truncate leading-snug"
                >
                  bhavsardaksh07@gmail.com
                </a>
              </div>

              {/* Availability Status Pill (Subtle Border Glow & Compact Padding) */}
              <div className="mt-5 sm:mt-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span className="font-mono text-[11px] font-semibold text-emerald-400 tracking-wider uppercase">
                    AVAILABLE FOR OPPORTUNITIES
                  </span>
                </div>
              </div>
            </div>

            {/* Middle Block — Navigation Card (3 cols) */}
            <div className="lg:col-span-3 rounded-2xl border border-border bg-card/60 backdrop-blur-xl p-4 sm:p-4.5 flex flex-col justify-start">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground font-medium mb-2.5 block">
                NAVIGATION
              </span>

              <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs font-mono">
                <a href="#hero" className="text-muted-foreground hover:text-[#ff6b4a] transition-colors py-0.5">
                  Home
                </a>
                <a href="#about" className="text-muted-foreground hover:text-[#ff6b4a] transition-colors py-0.5">
                  About
                </a>
                <a href="#experience" className="text-muted-foreground hover:text-[#ff6b4a] transition-colors py-0.5">
                  Experience
                </a>
                <a href="#projects" className="text-muted-foreground hover:text-[#ff6b4a] transition-colors py-0.5">
                  Projects
                </a>
                <a href="#stack-focus" className="text-muted-foreground hover:text-[#ff6b4a] transition-colors py-0.5">
                  Stack &amp; Focus
                </a>
                <a href="#contact" className="text-muted-foreground hover:text-[#ff6b4a] transition-colors py-0.5">
                  Contact
                </a>
              </div>
            </div>

            {/* Right Block — Elsewhere & Live Clock Card (4 cols) */}
            <div className="lg:col-span-4 rounded-2xl border border-border bg-card/60 backdrop-blur-xl p-4 sm:p-4.5 flex flex-col justify-start">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground font-medium mb-2.5 block">
                ELSEWHERE
              </span>

              {/* Compact Icon Buttons (32px / w-8 h-8) */}
              <div className="flex items-center gap-2 mb-3">
                <a
                  href="https://www.linkedin.com/in/bhavsar-daksh-devops/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="w-8 h-8 rounded-lg border border-border bg-muted/40 hover:bg-muted hover:border-primary/40 flex items-center justify-center text-foreground transition-all duration-200 group"
                >
                  <FaLinkedin className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
                </a>

                <a
                  href="https://github.com/Daksh-2211"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="w-8 h-8 rounded-lg border border-border bg-muted/40 hover:bg-muted hover:border-primary/40 flex items-center justify-center text-foreground transition-all duration-200 group"
                >
                  <FaGithub className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
                </a>
              </div>

              {/* Divider & Metadata Rows */}
              <div className="border-t border-border/50 pt-2.5 space-y-1.5">
                {/* Location Row (Accent Blue Icon) */}
                <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                  <Globe className="w-3 h-3 text-blue-500 dark:text-blue-400 shrink-0" />
                  <span>AHMEDABAD, IN — 23.0°N 72.5°E</span>
                </div>

                {/* Live IST Clock Row (Accent Orange Icon) */}
                <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                  <Clock className="w-3 h-3 text-[#ff6b4a] shrink-0" />
                  <span>
                    LOCAL TIME: {mounted ? currentTime : "--:--:-- -- (IST)"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pinned Bottom Copyright Bar */}
        <div className="max-w-6xl w-full mx-auto px-6 relative z-10 pt-6">
          <div className="border-t border-border pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] text-muted-foreground">
            <div>© {new Date().getFullYear()} BHAVSAR DAKSH. ALL RIGHTS RESERVED.</div>
            <div>CRAFTED WITH NEXT.JS, TAILWIND &amp; FRAMER MOTION</div>
          </div>
        </div>
      </footer>

      {/* Floating Chat FAB (Bottom-Right) */}
      <button
        type="button"
        onClick={scrollToContact}
        aria-label="Contact Daksh"
        className="fixed bottom-6 right-6 z-50 w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#ff6b4a] hover:bg-[#ff5a36] text-white shadow-xl shadow-[#ff6b4a]/25 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group cursor-pointer"
      >
        <MessageSquare className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-200" />
      </button>
    </>
  );
}
