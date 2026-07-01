import {
  Globe,
  Code2,
  Cloud,
  BrainCircuit,
  Workflow,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "web",
    title: "Website Development",
    description:
      "Fast, conversion-focused websites engineered with modern frameworks, SEO at the core, and pixel-perfect design.",
    icon: Globe,
    features: ["Next-gen frameworks", "SEO ready", "Conversion focused"],
  },
  {
    slug: "software",
    title: "Software Development",
    description:
      "Custom SaaS platforms, dashboards and internal tools built for scale, reliability and long-term maintainability.",
    icon: Code2,
    features: ["SaaS & dashboards", "Type-safe code", "Scales to millions"],
  },
  {
    slug: "cloud",
    title: "Cloud Solutions",
    description:
      "Cloud architecture, deployment pipelines and infrastructure that stays secure, observable and cost-efficient.",
    icon: Cloud,
    features: ["AWS · GCP · Azure", "CI/CD pipelines", "Observability"],
  },
  {
    slug: "ai",
    title: "AI Tools & Intelligent Solutions",
    description:
      "AI assistants, document intelligence, recommendation engines and predictive workflows tailored to your business.",
    icon: BrainCircuit,
    features: ["LLM assistants", "Doc intelligence", "Custom models"],
  },
  {
    slug: "automation",
    title: "Automation & Workflow Engineering",
    description:
      "We replace manual operations with automated workflows that save hours every week and remove human error.",
    icon: Workflow,
    features: ["Process automation", "API integrations", "Zero-touch ops"],
  },
  {
    slug: "marketing",
    title: "Digital Marketing",
    description:
      "Performance-driven SEO, paid campaigns and content systems that turn traffic into qualified pipeline.",
    icon: Megaphone,
    features: ["SEO & content", "Paid acquisition", "Analytics dashboards"],
  },
];