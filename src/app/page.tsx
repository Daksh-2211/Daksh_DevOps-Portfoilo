"use client";

import { useState } from "react";
import AnimatedBackground from "@/components/AnimatedBackground";
import Loader from "@/components/Loader";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/sections/About";
import StatsBar from "@/components/sections/StatsBar";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import StackFocus from "@/components/sections/StackFocus";
import EducationAndSkills from "@/components/EducationAndSkills";
import ContactCTA from "@/components/sections/ContactCTA";
import LetsConnectSpacer from "@/components/sections/LetsConnectSpacer";
import Footer from "@/components/sections/Footer";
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

      {/* Editorial Navigation Bar */}
      <Navbar />

      {/* Progress Bar (Sticky) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50 rounded-r-full"
        style={{ scaleX }}
      />

      {/* Content wrapper */}
      <div className={`transition-opacity duration-1000 ${loadingComplete ? "opacity-100" : "opacity-0"}`}>
        {/* Index 01 — Hero */}
        <Hero />

        {/* Index 02 — About / Profile */}
        <About />
        
        {/* Stats Bar */}
        <StatsBar />

        {/* Index 03 — Experience */}
        <Experience />

        {/* Index 04 — Recent Builds / Projects Showcase */}
        <Projects />

        {/* Index 05 — Achievements */}
        <Achievements />

        {/* Index 06 — Stack & Focus Showcase */}
        <StackFocus />

        {/* Index 07 — Education & Skills */}
        <EducationAndSkills />

        {/* Index 08 — Contact CTA */}
        <ContactCTA />

        {/* Dedicated Spacer Section (~300-350px) with Top Corner Brackets & Inline "LET'S CONNECT" Pill */}
        <LetsConnectSpacer />

        {/* 3-Column Editorial Footer with Giant Wordmark */}
        <Footer />
      </div>
    </main>
  );
}
