export interface TechIconItem {
  name: string;
  key: string;
  color: string;
  isPrimary?: boolean;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
  techIcons: TechIconItem[];
}

export const projects: Project[] = [
  {
    id: "odoo-erp-infrastructure",
    index: "PRJ — 01",
    title: "Production Odoo ERP Infrastructure Management",
    description:
      "Administered production Odoo ERP servers across multiple cloud platforms. Diagnosed and resolved a production crash-loop caused by an application port conflict; performed PostgreSQL sizing, tuning, and configuration for ERP workloads.",
    tags: ["Linux", "Docker", "PostgreSQL", "Nginx", "DigitalOcean", "Azure", "AWS"],
    techIcons: [
      { name: "Linux", key: "linux", color: "#FCC624", isPrimary: true },
      { name: "Docker", key: "docker", color: "#2496ED", isPrimary: true },
      { name: "PostgreSQL", key: "postgresql", color: "#4169E1", isPrimary: true },
      { name: "Nginx", key: "nginx", color: "#009639" },
      { name: "AWS", key: "aws", color: "#FF9900" },
      { name: "Azure", key: "azure", color: "#0089D6" },
      { name: "DigitalOcean", key: "digitalocean", color: "#0080FF" },
    ],
  },
  {
    id: "infrastructure-monitoring",
    index: "PRJ — 02",
    title: "Infrastructure Monitoring Dashboard",
    description:
      "Designed a monitoring stack to improve visibility across production servers — covering container resource usage, disk I/O, HTTP traffic, and application logs.",
    tags: ["Grafana", "Prometheus", "Loki", "Docker"],
    techIcons: [
      { name: "Grafana", key: "grafana", color: "#F46800", isPrimary: true },
      { name: "Prometheus", key: "prometheus", color: "#E6522C", isPrimary: true },
      { name: "Docker", key: "docker", color: "#2496ED", isPrimary: true },
      { name: "Loki / Telemetry", key: "opentelemetry", color: "#F5A800" },
    ],
  },
  {
    id: "cicd-pipeline-consolidation",
    index: "PRJ — 03",
    title: "Unified CI/CD Pipeline Consolidation",
    description:
      "Consolidated two branch-specific pipeline configurations into a single, rules-based pipeline — eliminating recurring merge conflicts between staging and production configs.",
    tags: ["GitLab CI", "YAML", "Git"],
    techIcons: [
      { name: "GitLab CI", key: "gitlab", color: "#FC6D26", isPrimary: true },
      { name: "Git", key: "git", color: "#F05032", isPrimary: true },
      { name: "GitHub Actions", key: "githubactions", color: "#2088FF", isPrimary: true },
      { name: "YAML Config", key: "yaml", color: "#CB171E" },
    ],
  },
  {
    id: "db-backup-automation",
    index: "PRJ — 04",
    title: "Database Backup Automation System",
    description:
      "Developed a Bash automation script for scheduled PostgreSQL backups with timestamped naming, retention cleanup, and audit logging. Validated the restore process on staging prior to production.",
    tags: ["PostgreSQL", "Bash", "Cron"],
    techIcons: [
      { name: "PostgreSQL", key: "postgresql", color: "#4169E1", isPrimary: true },
      { name: "GNU Bash", key: "gnubash", color: "#4EAA25", isPrimary: true },
      { name: "Linux OS", key: "linux", color: "#FCC624" },
      { name: "Cron Scheduler", key: "clock", color: "#03A9F4" },
    ],
  },
];
