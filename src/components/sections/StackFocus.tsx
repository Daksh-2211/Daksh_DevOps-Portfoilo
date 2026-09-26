"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cloud,
  Server,
  Cpu,
  GitBranch,
  Activity,
  Terminal,
  Database,
  Layers,
  Zap,
  CheckCircle2,
  Workflow,
  Box,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import {
  SiDocker,
  SiKubernetes,
  SiTerraform,
  SiJenkins,
  SiGithubactions,
  SiPrometheus,
  SiGrafana,
  SiPostgresql,
  SiNginx,
  SiLinux,
  SiHelm,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { stackCategories, focusAreas, StackCategory, FocusArea } from "@/data/stack";
import SectionBackground from "@/components/SectionBackground";

// --- DevOps Node Network Data Structure ---
interface DevOpsNode {
  id: string;
  label: string;
  category: string;
  desc: string;
  icon: React.ElementType;
  color: string;
  ring: number; // 0 = Center, 1 = Ring 1, 2 = Ring 2
  angle: number; // in degrees
}

const DEVOPS_NODES: DevOpsNode[] = [
  {
    id: "aws",
    label: "AWS / Cloud",
    category: "Cloud Platform",
    desc: "Primary cloud infrastructure provider — EC2, EKS, S3, IAM, VPC, and CloudWatch.",
    icon: FaAws,
    color: "#FF9900",
    ring: 0,
    angle: 0,
  },
  {
    id: "kubernetes",
    label: "Kubernetes (EKS)",
    category: "Orchestration",
    desc: "Production container orchestration, auto-scaling, ingress control, and rolling deployments.",
    icon: SiKubernetes,
    color: "#326CE5",
    ring: 1,
    angle: 0,
  },
  {
    id: "docker",
    label: "Docker",
    category: "Containers",
    desc: "Multi-stage production image builds, rootless containers, and compose environments.",
    icon: SiDocker,
    color: "#2496ED",
    ring: 1,
    angle: 60,
  },
  {
    id: "terraform",
    label: "Terraform",
    category: "Infrastructure as Code",
    desc: "Declarative cloud provisioning, remote state management, and reproducible environments.",
    icon: SiTerraform,
    color: "#844FBA",
    ring: 1,
    angle: 120,
  },
  {
    id: "jenkins",
    label: "Jenkins",
    category: "CI/CD Automation",
    desc: "Custom scripted Jenkinsfiles, distributed build nodes, and enterprise release pipelines.",
    icon: SiJenkins,
    color: "#D24939",
    ring: 1,
    angle: 180,
  },
  {
    id: "githubactions",
    label: "GitHub Actions",
    category: "CI/CD Pipelines",
    desc: "Automated workflow triggers, matrix builds, deployment gates, and secret management.",
    icon: SiGithubactions,
    color: "#2088FF",
    ring: 1,
    angle: 240,
  },
  {
    id: "prometheus",
    label: "Prometheus",
    category: "Observability",
    desc: "Time-series metrics collection, custom alert rules, and target scraping.",
    icon: SiPrometheus,
    color: "#E6522C",
    ring: 1,
    angle: 300,
  },
  {
    id: "grafana",
    label: "Grafana",
    category: "Observability",
    desc: "Real-time production dashboards, Loki log queries, and alerting integrations.",
    icon: SiGrafana,
    color: "#F46800",
    ring: 2,
    angle: 30,
  },
  {
    id: "postgresql",
    label: "PostgreSQL",
    category: "Databases",
    desc: "Relational database administration, connection pooling, and backup automation.",
    icon: SiPostgresql,
    color: "#4169E1",
    ring: 2,
    angle: 90,
  },
  {
    id: "nginx",
    label: "Nginx",
    category: "Networking",
    desc: "Reverse proxying, SSL termination, load balancing, and rate limiting.",
    icon: SiNginx,
    color: "#009639",
    ring: 2,
    angle: 150,
  },
  {
    id: "linux",
    label: "Linux / Bash",
    category: "OS & Automation",
    desc: "Shell scripting, systemd service management, cron jobs, and kernel tuning.",
    icon: SiLinux,
    color: "#FCC624",
    ring: 2,
    angle: 210,
  },
  {
    id: "helm",
    label: "Helm",
    category: "Package Mgmt",
    desc: "Kubernetes chart templates, release versioning, and environment config values.",
    icon: SiHelm,
    color: "#0F1689",
    ring: 2,
    angle: 270,
  },
];

// --- CI/CD Flow Pipelines Data Structure ---
interface PipelineFlow {
  title: string;
  badge: string;
  steps: { label: string; sub: string }[];
}

const PIPELINE_FLOWS: PipelineFlow[] = [
  {
    title: "Production CI/CD Release Pipeline",
    badge: "RELEASE AUTOMATION",
    steps: [
      { label: "Git Push", sub: "Source Code" },
      { label: "Docker Build", sub: "Multi-Stage" },
      { label: "Automated Tests", sub: "Lint & Gate" },
      { label: "Terraform Apply", sub: "Cloud Infra" },
      { label: "EKS Rollout", sub: "Zero Downtime" },
      { label: "Grafana Monitor", sub: "Live Telemetry" },
    ],
  },
  {
    title: "Infrastructure as Code (IaC) Workflow",
    badge: "CLOUD AUTOMATION",
    steps: [
      { label: "Terraform HCL", sub: "Git Commit" },
      { label: "TFLint & Sec", sub: "Static Audit" },
      { label: "TF Plan", sub: "Spec Review" },
      { label: "Approval Gate", sub: "Peer Signoff" },
      { label: "TF Apply", sub: "AWS Provision" },
      { label: "State Lock", sub: "S3 + DynamoDB" },
    ],
  },
  {
    title: "DevSecOps & Compliance Security Flow",
    badge: "SECURITY GATE",
    steps: [
      { label: "Code Commit", sub: "Developer Push" },
      { label: "SonarQube", sub: "Static Analysis" },
      { label: "Trivy Scan", sub: "Container Vuln" },
      { label: "Image Sign", sub: "Cosign / ECR" },
      { label: "Signed Deploy", sub: "Enforced Policy" },
    ],
  },
];

// --- Subcomponent: DevOps Interactive Node Graph ---
function DevOpsNodeDiagram() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const centerNode = DEVOPS_NODES.find((n) => n.id === "aws")!;
  const ring1Nodes = DEVOPS_NODES.filter((n) => n.ring === 1);
  const ring2Nodes = DEVOPS_NODES.filter((n) => n.ring === 2);
  const activeNode = DEVOPS_NODES.find((n) => n.id === selectedId) || centerNode;

  // Trigonometric polar-to-cartesian coordinate positioning
  const getNodeCoords = (angleDeg: number, ringLevel: number) => {
    const radius = ringLevel === 1 ? 125 : 215;
    const angleRad = (angleDeg - 90) * (Math.PI / 180);
    const x = Math.round(Math.cos(angleRad) * radius);
    const y = Math.round(Math.sin(angleRad) * radius);
    return { x, y };
  };

  return (
    <div className="my-12 p-6 sm:p-8 rounded-3xl bg-card/80 backdrop-blur-xl border border-border/80 shadow-2xl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-xs text-primary uppercase tracking-widest block mb-1">
            // INTERACTIVE ARCHITECTURE GRAPH
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
            <Workflow className="w-6 h-6 text-primary" />
            DevOps Tooling &amp; Infrastructure Ecosystem
          </h3>
        </div>
        <p className="text-xs font-mono text-muted-foreground bg-muted/60 px-3 py-1.5 rounded-full border border-border">
          Hover/Tap nodes to inspect connectivity &amp; role
        </p>
      </div>

      {/* Stage Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left/Center Graph Canvas */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center relative min-h-[380px] sm:min-h-[460px] w-full overflow-hidden select-none">
          {/* Orbital SVG Lines Layer */}
          <div className="relative w-[340px] sm:w-[480px] h-[340px] sm:h-[480px] flex items-center justify-center">
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="-240 -240 480 480"
            >
              {/* Background Orbit Circles */}
              <circle cx="0" cy="0" r="125" className="stroke-border/40 fill-none stroke-dasharray-[4_6]" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="215" className="stroke-border/20 fill-none stroke-dasharray-[4_8]" strokeWidth="1.5" />

              {/* Connecting Lines to Ring 1 */}
              {ring1Nodes.map((node) => {
                const { x, y } = getNodeCoords(node.angle, 1);
                const isSelected = selectedId === node.id;
                const isDimmed = selectedId !== null && selectedId !== node.id;

                return (
                  <line
                    key={`line-${node.id}`}
                    x1="0"
                    y1="0"
                    x2={x}
                    y2={y}
                    className={`transition-all duration-300 ${
                      isSelected
                        ? "stroke-primary stroke-[3px] opacity-100 filter drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                        : isDimmed
                        ? "stroke-border/20 stroke-[1px] opacity-20"
                        : "stroke-primary/30 stroke-[1.5px] opacity-60"
                    }`}
                  />
                );
              })}

              {/* Connecting Lines to Ring 2 */}
              {ring2Nodes.map((node) => {
                const { x, y } = getNodeCoords(node.angle, 2);
                const isSelected = selectedId === node.id;
                const isDimmed = selectedId !== null && selectedId !== node.id;

                return (
                  <line
                    key={`line-${node.id}`}
                    x1="0"
                    y1="0"
                    x2={x}
                    y2={y}
                    className={`transition-all duration-300 stroke-dasharray-[4_4] ${
                      isSelected
                        ? "stroke-primary stroke-[3px] opacity-100 filter drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                        : isDimmed
                        ? "stroke-border/10 stroke-[1px] opacity-15"
                        : "stroke-primary/20 stroke-[1px] opacity-40"
                    }`}
                  />
                );
              })}
            </svg>

            {/* Center Node (AWS / Cloud) */}
            <motion.div
              onClick={() => setSelectedId(centerNode.id)}
              onMouseEnter={() => setSelectedId(centerNode.id)}
              whileHover={{ scale: 1.1 }}
              className={`absolute cursor-pointer rounded-full p-4 flex flex-col items-center justify-center gap-1.5 shadow-2xl transition-all duration-300 z-30 ${
                selectedId === centerNode.id
                  ? "bg-primary text-primary-foreground ring-4 ring-primary/40 scale-110 shadow-[0_0_30px_rgba(16,185,129,0.6)]"
                  : "bg-primary/90 text-primary-foreground ring-2 ring-primary/30 hover:ring-primary shadow-[0_0_20px_rgba(16,185,129,0.3)]"
              }`}
              style={{ width: "90px", height: "90px" }}
            >
              <centerNode.icon className="w-8 h-8 text-white" />
              <span className="font-mono text-[10px] font-extrabold tracking-tight uppercase text-center leading-none text-white">
                AWS CLOUD
              </span>
            </motion.div>

            {/* Ring 1 Nodes */}
            {ring1Nodes.map((node) => {
              const { x, y } = getNodeCoords(node.angle, 1);
              const isSelected = selectedId === node.id;
              const isDimmed = selectedId !== null && selectedId !== node.id;

              return (
                <div
                  key={node.id}
                  className="absolute z-20 pointer-events-auto"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                  }}
                >
                  <motion.div
                    onClick={() => setSelectedId(node.id)}
                    onMouseEnter={() => setSelectedId(node.id)}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className={`-translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-xl px-3 py-2 flex items-center gap-2 border text-xs font-semibold backdrop-blur-md transition-all duration-300 ${
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary shadow-[0_0_20px_rgba(16,185,129,0.6)]"
                        : isDimmed
                        ? "bg-card/40 border-border/30 text-muted-foreground/40 opacity-30"
                        : "bg-card/90 border-border text-foreground hover:border-primary/60 hover:text-primary shadow-md"
                    }`}
                  >
                    <node.icon className="w-4 h-4 shrink-0" style={{ color: isSelected ? "#fff" : node.color }} />
                    <span className="font-mono whitespace-nowrap">{node.label}</span>
                  </motion.div>
                </div>
              );
            })}

            {/* Ring 2 Nodes */}
            {ring2Nodes.map((node) => {
              const { x, y } = getNodeCoords(node.angle, 2);
              const isSelected = selectedId === node.id;
              const isDimmed = selectedId !== null && selectedId !== node.id;

              return (
                <div
                  key={node.id}
                  className="absolute z-20 pointer-events-auto"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                  }}
                >
                  <motion.div
                    onClick={() => setSelectedId(node.id)}
                    onMouseEnter={() => setSelectedId(node.id)}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className={`-translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 border text-[11px] font-medium backdrop-blur-md transition-all duration-300 ${
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary shadow-[0_0_20px_rgba(16,185,129,0.6)]"
                        : isDimmed
                        ? "bg-card/40 border-border/30 text-muted-foreground/40 opacity-30"
                        : "bg-card/80 border-border/70 text-muted-foreground hover:border-primary/50 hover:text-foreground shadow-sm"
                    }`}
                  >
                    <node.icon className="w-3.5 h-3.5 shrink-0" style={{ color: isSelected ? "#fff" : node.color }} />
                    <span className="font-mono whitespace-nowrap">{node.label}</span>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Touch-Friendly Mobile Chips Row (<768px) */}
          <div className="flex sm:hidden overflow-x-auto w-full gap-2 py-3 px-1 mt-4 scrollbar-none">
            {DEVOPS_NODES.map((node) => (
              <button
                key={`chip-${node.id}`}
                onClick={() => setSelectedId(node.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono whitespace-nowrap border shrink-0 transition-all ${
                  selectedId === node.id
                    ? "bg-primary text-primary-foreground border-primary shadow-md"
                    : "bg-muted/50 border-border text-muted-foreground"
                }`}
              >
                <node.icon className="w-3.5 h-3.5" />
                <span>{node.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Info Panel */}
        <div className="lg:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-muted/40 border border-border/80 p-6 flex flex-col justify-between min-h-[220px] shadow-lg relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                <activeNode.icon className="w-24 h-24" style={{ color: activeNode.color }} />
              </div>

              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-card border border-border shadow-sm">
                    <activeNode.icon className="w-6 h-6" style={{ color: activeNode.color }} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-foreground leading-tight">
                      {activeNode.label}
                    </h4>
                    <span className="font-mono text-[11px] text-primary tracking-wider uppercase font-semibold">
                      {activeNode.category}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  {activeNode.desc}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-border/60 flex items-center justify-between text-xs font-mono text-muted-foreground">
                <span className="inline-flex items-center gap-1 text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Production Ready
                </span>
                <span>Role: Core Tool</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// --- Subcomponent: Animated Pipeline Flow Diagrams ---
function PipelineFlows() {
  const [activeFlowIdx, setActiveFlowIdx] = useState<number | null>(0);
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);

  return (
    <div className="mt-16">
      <div className="mb-8 text-center md:text-left">
        <span className="font-mono text-xs text-primary uppercase tracking-widest block mb-1">
          // CI/CD &amp; RELEASE PIPELINES
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-foreground">
          Automated CI/CD &amp; Release Flow Diagrams
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Sequential execution paths from developer commit to live production deployment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PIPELINE_FLOWS.map((flow, flowIdx) => {
          const isActive = activeFlowIdx === flowIdx;

          return (
            <motion.div
              key={flow.title}
              onClick={() => setActiveFlowIdx(isActive ? null : flowIdx)}
              whileHover={{ y: -4 }}
              className={`rounded-2xl p-5 sm:p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                isActive
                  ? "bg-card border-primary shadow-xl ring-1 ring-primary/30"
                  : "bg-card/60 border-border/80 hover:border-primary/50 shadow-md"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded bg-primary/10 text-primary border border-primary/20">
                    {flow.badge}
                  </span>
                  <Sparkles className={`w-4 h-4 ${isActive ? "text-primary animate-pulse" : "text-muted-foreground/40"}`} />
                </div>

                <h4 className="text-base font-bold text-foreground mb-6 leading-snug">
                  {flow.title}
                </h4>

                {/* Pipeline Flow Steps */}
                <div className="space-y-2 relative">
                  {flow.steps.map((step, stepIdx) => {
                    const isStepHovered = hoveredStep === `${flowIdx}-${stepIdx}`;

                    return (
                      <div key={step.label} className="relative flex flex-col items-center">
                        <motion.div
                          onMouseEnter={() => setHoveredStep(`${flowIdx}-${stepIdx}`)}
                          onMouseLeave={() => setHoveredStep(null)}
                          whileHover={{ scale: 1.03 }}
                          className={`w-full px-3.5 py-2.5 rounded-xl border flex items-center justify-between transition-all duration-200 ${
                            isStepHovered || (isActive && stepIdx === 0)
                              ? "bg-primary text-primary-foreground border-primary shadow-md font-semibold"
                              : "bg-muted/40 border-border/70 text-foreground"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] opacity-60">0{stepIdx + 1}</span>
                            <span className="text-xs font-mono font-medium">{step.label}</span>
                          </div>
                          <span className="text-[10px] font-mono opacity-75">{step.sub}</span>
                        </motion.div>

                        {/* Animated Directional Arrow */}
                        {stepIdx < flow.steps.length - 1 && (
                          <div className="py-1 flex items-center justify-center">
                            <motion.div
                              animate={{ y: [0, 3, 0] }}
                              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                              className="text-primary"
                            >
                              <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                            </motion.div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-border/50 text-center font-mono text-[11px] text-muted-foreground flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                <span>Zero-Downtime Deployment</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// --- Category Card Component with Corner Brackets ---
function CategoryCard({ category, index }: { category: StackCategory; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 p-6 sm:p-7 shadow-lg hover:shadow-2xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between"
    >
      {/* Decorative Corner Brackets */}
      <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-primary/50 group-hover:w-5 group-hover:h-5 group-hover:border-primary transition-all duration-300 pointer-events-none rounded-tl-sm" />
      <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-primary/50 group-hover:w-5 group-hover:h-5 group-hover:border-primary transition-all duration-300 pointer-events-none rounded-br-sm" />

      <div>
        {/* Category Title */}
        <h3 className="text-lg font-bold text-foreground mb-4 tracking-tight group-hover:text-primary transition-colors duration-200">
          {category.title}
        </h3>

        {/* Outlined Tag Chips */}
        <div className="flex flex-wrap gap-2">
          {category.items.map((item, itemIdx) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 + itemIdx * 0.02 }}
              whileHover={{ scale: 1.05, borderColor: "rgba(16, 185, 129, 0.5)" }}
              className="font-mono text-xs text-muted-foreground/90 px-3 py-1.5 rounded-md border border-white/15 hover:border-primary/50 hover:text-foreground hover:bg-primary/10 transition-all duration-200 cursor-default select-none shadow-xs"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// --- Focus Area Item Component ---
function FocusItem({ area, index }: { area: FocusArea; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="border-l-2 border-primary pl-4 py-1.5 group hover:border-primary/80 transition-colors duration-200"
    >
      <span className="font-mono text-xs font-semibold tracking-wider text-primary mb-2 block uppercase">
        FOCUS — {area.index}
      </span>
      <h4 className="text-base sm:text-lg font-bold text-foreground leading-snug group-hover:text-primary transition-colors duration-200">
        {area.label}
      </h4>
    </motion.div>
  );
}

// --- Main Stack & Focus Section Component ---
export default function StackFocus() {
  return (
    <section id="stack-focus" className="py-20 lg:py-24 relative z-10 bg-background/50 overflow-hidden scroll-mt-28">
      {/* Background Grid Pattern */}
      <SectionBackground />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-primary/80 mb-3 block flex items-center justify-center gap-2">
            <span className="h-px w-6 bg-primary/40" />
            <span>INDEX 06 — TOOLKIT &amp; FOCUS</span>
            <span className="h-px w-6 bg-primary/40" />
          </span>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 inline-flex items-center gap-3">
            Stack &amp; focus
          </h2>

          <p className="text-muted-foreground text-base max-w-2xl mx-auto leading-relaxed mt-2">
            Production-tested technologies across AWS cloud, Kubernetes orchestration, CI/CD pipelines, and observability.
          </p>

          {/* Animated Underline Bar */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="h-1 w-20 bg-primary rounded-full mx-auto mt-6 origin-left"
          />
        </motion.div>

        {/* DevOps Interactive Architecture Node Network Diagram */}
        <DevOpsNodeDiagram />

        {/* CI/CD & Release Automation Flow Diagrams */}
        <PipelineFlows />

        {/* 3-Column Categorized Tag Grid */}
        <div className="mt-20">
          <h3 className="text-xl font-bold text-foreground mb-6 font-mono text-center md:text-left">
            // Categorized Toolkit
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {stackCategories.map((category, index) => (
              <CategoryCard key={category.title} category={category} index={index} />
            ))}
          </div>
        </div>

        {/* Focus Areas Row */}
        <div className="mt-20 pt-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {focusAreas.map((area, index) => (
            <FocusItem key={area.index} area={area} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
