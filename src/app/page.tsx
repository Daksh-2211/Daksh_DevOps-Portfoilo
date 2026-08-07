"use client";

import { useState } from "react";
import AnimatedBackground from "@/components/AnimatedBackground";
import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import EducationAndSkills from "@/components/EducationAndSkills";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="relative min-h-screen w-full selection:bg-primary/30 selection:text-foreground">
      {!loadingComplete && <Loader onComplete={() => setLoadingComplete(true)} />}

      {/* Global Animated Background */}
      <AnimatedBackground />

      {/* Progress Bar (Sticky) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50 rounded-r-full"
        style={{ scaleX }}
      />

      {/* Content wrapper */}
      <div className={`transition-opacity duration-1000 ${loadingComplete ? "opacity-100" : "opacity-0"}`}>
        <Hero />
        
        {/* Decorative Divider */}
        <div className="w-full flex justify-center py-12 relative z-10">
          <div className="w-px h-24 bg-gradient-to-b from-transparent via-border to-transparent" />
        </div>

        <Experience />
        <Achievements />
        
        {/* Decorative Divider */}
        <div className="w-full flex justify-center py-12 relative z-10 bg-muted/30">
          <div className="w-px h-24 bg-gradient-to-b from-transparent via-border to-transparent" />
        </div>

        <EducationAndSkills />

        {/* Footer */}
        <footer className="py-12 text-center text-muted-foreground relative z-10 bg-background/50 backdrop-blur-md border-t border-border">
          <p className="text-sm">
            © {new Date().getFullYear()} Daksh Bhavsar. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
