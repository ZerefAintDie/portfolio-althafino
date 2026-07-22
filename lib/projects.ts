export type ProjectCategory = "data" | "ml" | "others";

export type ProjectItem = {
  title: string;
  category: ProjectCategory;
  tag: string;
  tagColor: string;
  desc: string;
  stack: string[];
  image: string;
  github: string;
  demo: string;
};

export const PROJECT_CATEGORY_FILTERS = [
  { id: "all", label: "All" },
  { id: "data", label: "Data Analytics" },
  { id: "ml", label: "Machine Learning & AI" },
  { id: "others", label: "Others" },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    title: "Topic Modeler: BERTopic Dashboard",
    category: "ml",
    tag: "NLP",
    tagColor: "bg-violet-100 text-violet-700",
    desc: "End-to-end topic modeling web app that ingests raw text, runs BERTopic, and visualizes per-topic trends with interactive word clouds.",
    stack: ["Python", "BERTopic", "Streamlit", "Plotly"],
    image: "/projects/topic_modelling.png",
    github: "#",
    demo: "#",
  },
  {
    title: "Telco Churn Predictor: ML Pipeline",
    category: "ml",
    tag: "Prediction",
    tagColor: "bg-teal-100 text-teal-700",
    desc: "Gradient-boosted churn classification workflow with feature engineering, model explainability, and deployment-ready API structure.",
    stack: ["Python", "XGBoost", "SHAP", "FastAPI", "PostgreSQL"],
    image: "/projects/telco.png",
    github: "https://github.com/ZerefAintDie/Telco-Churn-Prediction",
    demo: "https://telco-churn-prediction-althafino.streamlit.app",
  },
  {
    title: "MHTax: Tax Court Case Analyzer",
    category: "ml",
    tag: "RAG",
    tagColor: "bg-blue-100 text-blue-700",
    desc: "RAG-based web app for analyzing Indonesian tax court cases, extracting key insights, and visualizing trends in legal decisions.",
    stack: ["Python", "RAG", "React"],
    image: "/projects/mhtax1.png",
    github: "#",
    demo: "https://mhtax.tech/login",
  },
  {
    title: "RAG Based QnA System",
    category: "ml",
    tag: "RAG",
    tagColor: "bg-blue-100 text-blue-700",
    desc: "RAG-based system for LCC Empat Pilar MPR RI - answering questions over uploaded PDFs using embedding and retrieval pipelines.",
    stack: ["Python", "LangChain", "Transformers", "Supabase"],
    image: "/projects/scorehub.png",
    github: "#",
    demo: "#",
  },
  {
    title: "IMDB Dashboard: ETL and Interactive Visualization",
    category: "data",
    tag: "Dashboard",
    tagColor: "bg-amber-100 text-amber-700",
    desc: "ETL pipeline for IMDB data ingestion, transformation, and visualization, enabling insights into movie trends, ratings, and industry patterns.",
    stack: ["Python", "SQL", "Power BI"],
    image: "/projects/imdb_dashboard.png",
    github: "#",
    demo: "#",
  },
  {
    title: "Nusantara Solution Analysis: SQL + Analytics",
    category: "data",
    tag: "SQL",
    tagColor: "bg-emerald-100 text-emerald-700",
    desc: "Analytics project centered on customer behavior analysis, segmentation, and insight extraction using SQL-driven workflows.",
    stack: ["SQL", "SQL Server", "Reporting"],
    image: "/projects/nusantara.png",
    github: "#",
    demo: "#",
  },
  {
    title: "MHKorp: Knowledge Management System",
    category: 'others',
    tag: "WEB APP",
    tagColor: "bg-rose-100 text-rose-700",
    desc: "Web application for managing and sharing knowledge within the organization.",
    stack: ["Vite", "TypeScript", "JavaScript", "React"],
    image: "/projects/mhkorp.png",
    github: "#",
    demo: "https://mhkorp.com/login",
  },
];
