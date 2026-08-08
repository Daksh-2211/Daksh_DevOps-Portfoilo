"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { projects, Project, TechIconItem } from "@/data/projects";
import {
  SiLinux,
  SiDocker,
  SiPostgresql,
  SiNginx,
  SiDigitalocean,
  SiGrafana,
  SiPrometheus,
  SiOpentelemetry,
  SiGitlab,
  SiGit,
  SiGithubactions,
  SiYaml,
  SiGnubash,
  SiClockify,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";
import SectionBackground from "@/components/SectionBackground";

// Map key string to React-Icons component
const ICON_MAP: Record<string, React.ElementType> = {
  linux: SiLinux,
  docker: SiDocker,
  postgresql: SiPostgresql,
  nginx: SiNginx,
  aws: FaAws,
  azure: VscAzure,
  digitalocean: SiDigitalocean,
  grafana: SiGrafana,
  prometheus: SiPrometheus,
  opentelemetry: SiOpentelemetry,
  gitlab: SiGitlab,
  git: SiGit,
  githubactions: SiGithubactions,
  yaml: SiYaml,
  gnubash: SiGnubash,
  clock: SiClockify,
};

// --- Tech Stack Icon Cluster Component ---
function IconCluster({ project, inView }: { project: Project; inView: boolean }) {
  return (
    <div className="rounded-xl border border-border bg-muted/40 p-4 sm:p-5 relative min-h-[140px] sm:min-h-[150px] flex items-center justify-center flex-wrap gap-2.5 sm:gap-3 overflow-hidden select-none">
      {/* Background Subtle Dot Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(var(--foreground) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      {/* Asymmetric Scattered Tech Icon Tiles */}
      {project.techIcons.map((iconItem: TechIconItem, idx: number) => {
        const IconComponent = ICON_MAP[iconItem.key] || SiLinux;
        const isPrimary = iconItem.isPrimary;

        return (
          <motion.div
            key={iconItem.name}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.35, delay: 0.06 + idx * 0.04 }}
            className="group/icon relative rounded-xl border border-border/60 bg-card backdrop-blur-sm p-2.5 sm:p-3 transition-all duration-300 hover:scale-110 hover:border-primary/40 hover:bg-muted shadow-md flex items-center justify-center"
            title={iconItem.name}
          >
            <IconComponent
              className={`transition-all duration-300 opacity-80 group-hover/icon:opacity-100 ${
                isPrimary ? "w-7 h-7 sm:w-8 sm:h-8" : "w-5 h-5 sm:w-6 sm:h-6"
              }`}
              style={{ color: iconItem.color }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}

// --- Desktop Deck Extraction Card Item ---
function DeckCard({
  project,
  index,
  total,
  scrollYProgress,
  slotWidth,
}: {
  project: Project;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  slotWidth: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  // Staggered multipliers for 4 cards in a row
  const slotMultipliers = [-1.5, -0.5, 0.5, 1.5];

  // Calibrated scroll ranges across 400vh scroll budget with 0.08 entry buffer & 0.26 settle hold:
  // Card 0: 0.08 -> 0.26
  // Card 1: 0.24 -> 0.42
  // Card 2: 0.40 -> 0.58
  // Card 3: 0.56 -> 0.74
  const start = 0.08 + index * 0.16;
  const end = start + 0.18;

  // Deck initial stack offsets
  const initialRotations = [-8, 6, -5, 7];
  const initialTranslateY = [0, 12, 24, 36];
  const initialScales = [1, 0.96, 0.92, 0.88];

  // Scroll Transforms from deck state to settled row state
  const x = useTransform(
    scrollYProgress,
    [start, end],
    [0, slotMultipliers[index] * slotWidth]
  );

  const translateY = useTransform(
    scrollYProgress,
    [start, end],
    [initialTranslateY[index], 0]
  );

  const rotate = useTransform(
    scrollYProgress,
    [start, end],
    [initialRotations[index], 0]
  );

  const scale = useTransform(
    scrollYProgress,
    [start, end],
    [initialScales[index], 1]
  );

  // Card z-index ensures top cards stack over lower cards cleanly in deck state
  const zIndex = total - index;

  return (
    <motion.div
      ref={cardRef}
      onViewportEnter={() => setInView(true)}
      style={{
        x,
        y: translateY,
        rotate,
        scale,
        zIndex,
      }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] xl:w-[290px] h-[440px] select-none"
    >
      {/* Inner Card Shell & Hover Layer */}
      <motion.div
        whileHover={{ scale: 1.04, y: -6 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="w-full h-full flex flex-col justify-between rounded-2xl bg-card border border-border hover:border-primary/50 p-5 md:p-6 shadow-xl hover:shadow-primary/10 transition-colors duration-300 group cursor-pointer"
      >
        {/* Index Header */}
        <div className="flex items-center justify-between pb-3 border-b border-border">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground font-medium group-hover:text-primary transition-colors">
            {project.index}
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-muted-foreground/60 group-hover:text-primary transition-colors" />
        </div>

        {/* Tech Stack Icon Cluster Hero Area */}
        <div className="my-3">
          <IconCluster project={project} inView={inView} />
        </div>

        {/* Content Details */}
        <div className="flex-1 flex flex-col justify-between space-y-3">
          <div>
            <h3 className="text-base md:text-lg font-bold tracking-tight text-foreground mb-2 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>

            <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
              {project.description}
            </p>
          </div>

          {/* Monospace Quiet Tags */}
          <div className="pt-3 border-t border-border/50 truncate">
            <span className="font-mono text-[11px] text-muted-foreground tracking-wide truncate block">
              {project.tags.slice(0, 4).join(" · ")}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// --- Mobile/Tablet Vertical Fallback Card Component ---
function MobileProjectCard({ project }: { project: Project }) {
  const [inView, setInView] = useState(false);

  return (
    <motion.div
      onViewportEnter={() => setInView(true)}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full rounded-2xl bg-card border border-border p-6 shadow-lg space-y-5"
    >
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground font-medium">
          {project.index}
        </span>
        <ExternalLink className="w-4 h-4 text-muted-foreground/60" />
      </div>

      <IconCluster project={project} inView={inView} />

      <div className="space-y-3">
        <h3 className="text-xl font-bold tracking-tight text-foreground">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {project.description}
        </p>
        <div className="pt-3 border-t border-border/50">
          <span className="font-mono text-xs text-muted-foreground tracking-wide">
            {project.tags.join(" · ")}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// --- Main Projects Section Component ---
export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [slotWidth, setSlotWidth] = useState(280);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 1280) {
        setSlotWidth(240);
      } else if (w < 1536) {
        setSlotWidth(285);
      } else {
        setSlotWidth(320);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Framer Motion Scroll Progress bound directly to the desktop 400vh scroll container ref
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="projects" className="relative z-10 bg-background/50 scroll-mt-28">
      {/* Desktop Sticky Deck Extraction View (lg:block) with 400vh Scroll Budget */}
      <div ref={containerRef} className="hidden lg:block relative h-[400vh]">
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
          {/* Background Grid Pattern */}
          <SectionBackground />

          {/* Section Header */}
          <div className="text-center z-20 mb-8 max-w-2xl px-6">
            <span className="font-mono text-xs uppercase tracking-widest text-primary/80 mb-2 block flex items-center justify-center gap-2">
              <span className="h-px w-6 bg-primary/40" />
              <span>INDEX 04 — SELECTED WORK</span>
              <span className="h-px w-6 bg-primary/40" />
            </span>

            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
              Recent builds
            </h2>

            <p className="text-muted-foreground text-sm leading-relaxed">
              Infrastructure &amp; platform engineering — from production incident response to CI/CD and observability.
            </p>
          </div>

          {/* Sticky Cards Deck Stage */}
          <div className="relative w-full max-w-[1400px] h-[480px] flex items-center justify-center z-20">
            {projects.map((project, index) => (
              <DeckCard
                key={project.id}
                project={project}
                index={index}
                total={projects.length}
                scrollYProgress={scrollYProgress}
                slotWidth={slotWidth}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Fallback Vertical View (lg:hidden) */}
      <div className="block lg:hidden py-20 lg:py-24 px-6 max-w-3xl mx-auto space-y-12 relative z-10">
        <div className="text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-primary/80 mb-2 block flex items-center justify-center gap-2">
            <span className="h-px w-6 bg-primary/40" />
            <span>INDEX 04 — SELECTED WORK</span>
            <span className="h-px w-6 bg-primary/40" />
          </span>
          <h2 className="text-3xl font-bold tracking-tight mb-3">
            Recent builds
          </h2>
          <p className="text-muted-foreground text-sm">
            Infrastructure &amp; platform engineering work.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {projects.map((project) => (
            <MobileProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
