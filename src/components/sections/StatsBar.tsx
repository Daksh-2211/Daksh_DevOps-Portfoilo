"use client";

import { motion } from "framer-motion";
import { MapPin, Briefcase, Cpu, CheckCircle2 } from "lucide-react";
import SectionBackground from "@/components/SectionBackground";

interface StatItem {
  label: string;
  value: string;
  subtext?: string;
  icon: React.ElementType;
}

const STATS: StatItem[] = [
  {
    label: "BASED IN",
    value: "Ahmedabad, India",
    subtext: "UTC +5:30 (IST)",
    icon: MapPin,
  },
  {
    label: "EXPERIENCE",
    value: "2+ Years",
    subtext: "Cloud & DevOps Engineering",
    icon: Briefcase,
  },
  {
    label: "FOCUS",
    value: "DevOps & Infra",
    subtext: "Automation / Kubernetes / CI-CD",
    icon: Cpu,
  },
  {
    label: "STATUS",
    value: "Open to roles",
    subtext: "Remote & Global opportunities",
    icon: CheckCircle2,
  },
];

export default function StatsBar() {
  return (
    <section className="relative z-10 py-12 bg-background/50 border-y border-border/80 overflow-hidden">
      {/* Background Grid Pattern */}
      <SectionBackground />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-border/60 lg:divide-x lg:divide-border/60 border border-border/60 rounded-2xl bg-card/40 backdrop-blur-sm overflow-hidden shadow-sm">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 md:p-8 flex flex-col justify-between group hover:bg-muted/30 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/70" />
                    {stat.label}
                  </span>
                  <Icon className="w-4 h-4 text-muted-foreground/60 group-hover:text-primary transition-colors duration-300" />
                </div>

                <div>
                  <div className="text-xl md:text-2xl font-bold font-sans tracking-tight text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                    {stat.value}
                  </div>
                  {stat.subtext && (
                    <div className="font-mono text-xs text-muted-foreground/80">
                      {stat.subtext}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
