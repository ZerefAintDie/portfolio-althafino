import { GraduationCap, Briefcase } from "lucide-react";
import type { TECH_LOGOS } from "../lib/techlogos";

type ToolSlug = keyof typeof TECH_LOGOS;

// ─── Data ─────────────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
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
  { name: "Docker", slug: "docker", category: "data" },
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
  { name: "Docker", slug: "docker", size: "md" as const },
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
    title: "B.Sc. Data Science (3.79 GPA)",
    org: "Universitas Sebelas Maret (UNS)",
    location: "Surakarta, Indonesia",
    desc: "Focusing on applied statistics, machine learning, and data-driven decision making. Active in the campus data science community.",
  },
  {
    type: "edu",
    icon: GraduationCap,
    period: "Aug 2024 - Dec 2024",
    title: "Teaching Assistant - Computer Organization and Architecture",
    org: "Universitas Sebelas Maret (UNS)",
    location: "Surakarta, Indonesia",
    desc: "Assisted in teaching sessions on basic computer architecture. Conducted experiments on hardware performance and optimization.",
  },
  {
    type: "edu",
    icon: GraduationCap,
    period: "May 2025",
    title: "Live Class Mentor - Database Design and Implementation",
    org: "Universitas Sebelas Maret (UNS)",
    location: "Surakarta, Indonesia",
    desc: "Served as a Liveclass Mentor for the Database Design and Implementation course, guiding participants in understanding database concepts, relational database design, normalization, ERD creation, and SQL implementation.",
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
    title: "Data Science & Web Dev Intern",
    org: "KAP Hikmah & Arief",
    location: "Yogyakarta, Indonesia",
    desc: "Worked on frontend development and data science projects, contributing to the creation of interactive dashboards and RAG based chatbot.",
  },
];

// Certificate

export const CERTIFICATE_CATEGORY_FILTERS = [
  { id: "all", label: "All" },
  { id: "comps", label: "Competition" },
  { id: "org", label: "Organization" },
  { id: "assist", label: "Assistance" },
  { id: "event", label: "Events" },
] as const;

export type CertificateCategory = "org" | "comps" | "assist" | "event";

export type CertificateItem = {
  title: string;
  category: CertificateCategory;
  tag: string;
  tagColor: string;
  loc: string;
  desc: string;
  image: string;
};


export const CERTIFICATE: CertificateItem[] = [
  {
    title: 'Statistics Competition - Dokter Data UNDIP 2024',
    category: "comps",
    tag:'Competition',
    tagColor: 'bg-red-100 text-red-700',
    loc: 'Semarang, Jawa Tengah',
    desc: 'Answering questions and solving problems using traditional statistical methods.',
    image: '/certificates/Dokter Data.png'
  },
  {
    title: 'Data Science Competition - DAC ITS 2025',
    category: "comps",
    tag:'Competition',
    tagColor: 'bg-red-100 text-red-700',
    loc: 'Surabaya, Jawa Timur',
    desc: 'Developed NLP models to solve real-world analysis challenges.',
    image: '/certificates/DAC.jpg'
  },
  {
    title: 'Data Science Competition - Datathon UI 2025',
    category: "comps",
    tag:'Competition',
    tagColor: 'bg-red-100 text-red-700',
    loc: 'Depok, Jawa Barat',
    desc: 'Processed large scale datasets and delivered data-driven business insights.',
    image: '/certificates/Datathon.png'
  },
  {
    title: 'Data Science Competition - Gammafest IPB 2025',
    category: "comps",
    tag:'Competition',
    tagColor: 'bg-red-100 text-red-700',
    loc: 'Bogor, Jawa Barat',
    desc: 'Competed in designing machine learning solutions to predict football team winner.',
    image: '/certificates/Gammafest.jpg'
  },
  {
    title: 'Data Visualization Competition - Pingfest UNS 2025',
    category: "comps",
    tag:'Competition',
    tagColor: 'bg-red-100 text-red-700',
    loc: 'Surakarta, Jawa Tengah',
    desc: 'Created interactive dashboards and visual stories to communicate analytical insights.',
    image: '/certificates/Datviz_Pingfest.png'
  },
  {
    title: 'Coordinator of Curriculum Division - PKKMB FATISDA UNS 2025',
    category: "org",
    tag:'Organization',
    tagColor: 'bg-violet-100 text-violet-700',
    loc: 'Surakarta, Jawa Tengah',
    desc: 'Led the curriculum division to design tasks for new students at PKKMB FATISDA event.',
    image: '/certificates/Koor Kuri.png'
  },
  {
    title: 'Coordinator of Media Division - Networking FATISDA UNS 2024',
    category: "org",
    tag:'Organization',
    tagColor: 'bg-violet-100 text-violet-700',
    loc: 'Surakarta, Jawa Tengah',
    desc: 'Managed media publications and documentation workflows for the annual networking event.',
    image: '/certificates/Panit Networking 2024.png'
  },
  {
    title: 'Coordinator of Mentor Division - PKKMB FATISDA UNS 2024',
    category: "org",
    tag:'Organization',
    tagColor: 'bg-violet-100 text-violet-700',
    loc: 'Surakarta, Jawa Tengah',
    desc: 'Supervised and guided mentor teams to assist new students throughout their first year.',
    image: '/certificates/KoorKambing2024.png'
  },
  {
    title: 'Staff of Curriculum Division - PKKMB FATISDA UNS 2024',
    category: "org",
    tag:'Organization',
    tagColor: 'bg-violet-100 text-violet-700',
    loc: 'Surakarta, Jawa Tengah',
    desc: 'Assisted the curriculum division to design tasks for new students at PKKMB FATISDA event.',
    image: '/certificates/Staff Kuri 2024.png'
  },
  {
    title: 'Live Class Mentor - Database Design and Implementation',
    category: "assist",
    tag:'Assistance',
    tagColor: 'bg-teal-100 text-teal-700',
    loc: 'Surakarta, Jawa Tengah',
    desc: 'Mentored students in relational database concepts, SQL queries, and normalization techniques.',
    image: '/certificates/LCUAS25_Fino.png'
  },
  {
    title: 'ShareX',
    category: "event",
    tag:'Event',
    tagColor: 'bg-amber-100 text-amber-700',
    loc: 'Surakarta, Jawa Tengah',
    desc: 'Participated in tech talks and collaborative sharing sessions focused on modern development.',
    image: '/certificates/ShareX.png'
  },
  {
    title: 'International Guest Lecture',
    category: "event",
    tag:'Event',
    tagColor: 'bg-amber-100 text-amber-700',
    loc: 'Surakarta, Jawa Tengah',
    desc: 'Attended an international lecture gaining insights into integrated operations management.',
    image: '/certificates/International Guest Lecture.png'
  },
]