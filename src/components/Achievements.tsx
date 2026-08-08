"use client";

import { motion } from "framer-motion";
import { Award, Trophy, Star } from "lucide-react";
import resumeData from "../data/resume.json";
import SectionBackground from "@/components/SectionBackground";

interface AwardItem {
  title: string;
  description: string;
  issuer: string;
  image?: string;
}

export default function Achievements() {
  const awards = resumeData.awards as AwardItem[];
  const { certifications, extra } = resumeData;

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="achievements" className="py-20 lg:py-24 relative z-10 bg-background/50 overflow-hidden scroll-mt-28">
      {/* Background Grid Pattern */}
      <SectionBackground />
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-primary/80 mb-3 block">
            INDEX 05 — ACHIEVEMENTS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 inline-flex items-center justify-center gap-4">
            <Trophy className="w-8 h-8 text-yellow-500" />
            Achievements & Impact
          </h2>
          <div className="h-1 w-20 bg-yellow-500 rounded-full mx-auto" />
        </motion.div>

        {/* Top Impact Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {awards.map((award, idx) => (
            <motion.div
              key={`award-${idx}`}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="relative group p-6 rounded-3xl bg-card border border-border shadow-lg overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center text-center gap-4">
                <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-full">
                  <Award className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">{award.title}</h3>
                <p className="text-sm text-muted-foreground">{award.description}</p>
                <div className="text-xs font-semibold px-3 py-1 bg-muted rounded-full mt-2">
                  {award.issuer}
                </div>
                {award.image && (
                  <div className="mt-2 flex justify-center w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={award.image} alt={`${award.title} Badge`} className="max-w-full h-auto rounded-lg shadow-sm border border-border/50 max-h-48 object-contain" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
          
          {/* Extra impact card */}
          {extra.map((item, idx) => (
            <motion.div
              key={`extra-${idx}`}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="relative group p-6 rounded-3xl bg-card border border-border shadow-lg overflow-hidden md:col-span-2 lg:col-span-1"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center text-center gap-4 h-full justify-center">
                <div className="p-3 bg-primary/10 text-primary rounded-full">
                  <Star className="w-8 h-8" />
                </div>
                <p className="text-sm font-medium leading-relaxed italic text-foreground/90">
                  &quot;{item}&quot;
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Marquee/Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-center mb-8">Certifications</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-background border border-border/60 rounded-full shadow-sm text-sm font-medium hover:border-primary/50 hover:shadow-md transition-all flex items-center gap-2 cursor-default"
              >
                <Award className="w-4 h-4 text-primary" />
                {cert}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
