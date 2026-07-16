import { GraduationCap, Briefcase } from "lucide-react";
import type { TECH_LOGOS } from "../lib/techlogos";

type ToolSlug = keyof typeof TECH_LOGOS;

// ─── Data ─────────────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const SKILLS_DATA = [
  { id: "all", label: "All" },
  { id: "data", label: "Data & Pipeline" },
  { id: "ml", label: "Machine Learning" },
  { id: "bi", label: "BI & Visualization" },
  { id: "gd", label: "Graphic Design" },
];

export const SKILLS_LIST = [
  { name: "Python", slug: "python", category: "ml" },
  { name: "SQL Server", slug: "sqlserver", category: "data" },
  { name: "Pandas", slug: "pandas", category: "data" },
  { name: "NumPy", slug: "numpy", category: "data" },
  { name: "Spark", slug: "spark", category: "data" },
  { name: "Hadoop", slug: "hadoop", category: "data" },
  { name: "PostgreSQL", slug: "postgresql", category: "data" },
  { name: "Scikit-Learn", slug: "scikitlearn", category: "ml" },
  { name: "PyTorch", slug: "pytorch", category: "ml" },
  { name: "FastAPI", slug: "fastapi", category: "ml" },
  { name: "PowerBI", slug: "powerbi", category: "bi" },
  { name: "Tableau", slug: "tableau", category: "bi" },
  { name: "Streamlit", slug: "streamlit", category: "bi" },
  { name: "Excel", slug: "excel", category: "bi" },
  { name: "Adobe Photoshop", slug: "adobephotoshop", category: "gd" },
  { name: "Adobe Illustrator", slug: "adobeillustrator", category: "gd" },
  { name: "Figma", slug: "figma", category: "gd" },
];

// ─── Skills & Tools ────────────────────────────────────────────────────────────
export const TOOLS: { name: string; slug: ToolSlug; size: "lg" | "md" | "sm" }[] = [
  { name: "Python", slug: "python", size: "lg" as const },
  { name: "SQL Server / SSMS", slug: "microsoftsqlserver", size: "lg" as const },
  { name: "PostgreSQL", slug: "postgresql", size: "md" as const },
  { name: "MySQL", slug: "mysql", size: "md" as const },
  { name: "Pandas", slug: "pandas", size: "md" as const },
  { name: "NumPy", slug: "numpy", size: "md" as const },
  { name: "Scikit-Learn", slug: "scikitlearn", size: "md" as const },
  { name: "FastAPI", slug: "fastapi", size: "md" as const },
  { name: "Streamlit", slug: "streamlit", size: "md" as const },
  { name: "SQLite", slug: "sqlite", size: "sm" as const },
  { name: "SQLAlchemy", slug: "sqlalchemy", size: "sm" as const },
  { name: "Supabase", slug: "supabase", size: "sm" as const },
  { name: "Matplotlib", slug: "matplotlib", size: "sm" as const },
  { name: "Plotly", slug: "plotly", size: "sm" as const },
  { name: "Excel", slug: "excel", size: "sm" as const },
];

export const TOOLS_WITHOUT_LOGO = ["Tableau", "Power BI", "Seaborn"];

export const METHODS = [
  "NLP",
  "BERTopic",
  "LDA",
  "RAG Systems",
  "Predictive Modeling",
  "LLM Fine-tuning",
];

export const TIMELINE = [
  {
    type: "edu",
    icon: GraduationCap,
    period: "2023 - Present",
    title: "B.Sc. Data Science",
    org: "Universitas Sebelas Maret (UNS)",
    location: "Surakarta, Indonesia",
    desc: "Focusing on applied statistics, machine learning, and data-driven decision making. Active in the campus data science community.",
  },
  {
    type: "edu",
    icon: GraduationCap,
    period: "Aug 2025 - Dec 2025",
    title: "Teaching Assistant - Computer Organization and Architecture",
    org: "Universitas Sebelas Maret (UNS)",
    location: "Surakarta, Indonesia",
    desc: "Assisted in teaching sessions on basic computer architecture. Conducted experiments on hardware performance and optimization.",
  },
  {
    type: "edu",
    icon: GraduationCap,
    period: "Feb 2026 - Jul 2026",
    title: "Teaching Assistant - Information Systems Engineering",
    org: "Universitas Sebelas Maret (UNS)",
    location: "Surakarta, Indonesia",
    desc: "Assisted in teaching sessions on information systems engineering. Conducted experiments on website development especially in Frontend.",
  },
    {
    type: "work",
    icon: Briefcase,
    period: "Feb 2026 - Jul 2026",
    title: "Frontend & Data Science Intern",
    org: "KAP Hikmah & Arief",
    location: "Yogyakarta, Indonesia",
    desc: "Worked on frontend development and data science projects, contributing to the creation of interactive dashboards and RAG based chatbot.",
  },
];


