export interface StackCategory {
  title: string;
  items: string[];
}

export interface FocusArea {
  index: string;
  label: string;
}

export const stackCategories: StackCategory[] = [
  {
    title: "Cloud & Hosting",
    items: ["AWS", "Azure", "DigitalOcean"],
  },
  {
    title: "Containers & Orchestration",
    items: ["Docker", "Docker Compose", "Docker (rootless)", "systemd", "cAdvisor"],
  },
  {
    title: "CI/CD & Version Control",
    items: ["GitLab CI", "Git", "GitHub", "Gitea", "YAML"],
  },
  {
    title: "Databases & Caching",
    items: ["PostgreSQL", "Redis"],
  },
  {
    title: "Web Servers & Networking",
    items: ["Nginx", "Apache", "GeoIP2", "DNS (SPF/PTR)"],
  },
  {
    title: "Observability & Monitoring",
    items: ["Grafana", "Prometheus", "Loki"],
  },
  {
    title: "Scripting & Automation",
    items: ["Bash", "Cron"],
  },
  {
    title: "Platforms / ERP",
    items: ["Odoo", "Magento", "Linux (Ubuntu)"],
  },
];

export const focusAreas: FocusArea[] = [
  { index: "01", label: "Production infrastructure & incident response" },
  { index: "02", label: "CI/CD & release automation" },
  { index: "03", label: "Observability, databases & backup automation" },
];
