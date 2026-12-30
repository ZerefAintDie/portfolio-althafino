export type ProjectCategory = "data" | "ml" | "others";

export type ProjectItem = {
  title: string;
  category: ProjectCategory;
  tag: string;
  tagColor: string;
  desc: string;
  stack: string[];
  image: string;
  github?: string;
  /** Public URL of the running project. */
  demo?: string;
  /** URL shown in the preview iframe. Without it, the preview shows `image`. */
  embed?: string;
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
    embed: "https://telco-churn-prediction-althafino.streamlit.app/?embed=true",
  },
  {
    title: "MHTax: Tax Court Case Analyzer",
    category: "ml",
    tag: "RAG",
    tagColor: "bg-blue-100 text-blue-700",
    desc: "RAG-based web app for analyzing Indonesian tax court cases, extracting key insights, and visualizing trends in legal decisions.",
    stack: ["Python", "RAG", "React"],
    image: "/projects/mhtax1.png",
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
  },
  {
    title: "BolaCek: Temporal Fact-Checking for Indonesian Football",
    category: "ml",
    tag: "RAG",
    tagColor: "bg-blue-100 text-blue-700",
    desc: "Team project that checks Indonesian football claims against the Wikipedia and Wikidata versions valid on the claim date. Hybrid retrieval with a LoRA-tuned Qwen2.5-3B raised macro-F1 from 0.33 (zero-shot) to 0.79 on 110 test claims.",
    stack: ["Python", "Qwen2.5", "LoRA", "Qdrant", "FastAPI", "React"],
    image: "/projects/bolacek.png",
    demo: "/demos/bolacek/index.html",
    embed: "/demos/bolacek/index.html",
  },
  {
    title: "REACTA: Sequential Music Recommendation",
    category: "ml",
    tag: "Recommender",
    tagColor: "bg-pink-100 text-pink-700",
    desc: "Replication of a RecSys 2025 paper that combines audio features with a model of human memory (ACT-R), trained on a 2% user sample of Deezer data. NDCG@10 was 10.37% against 8.11% for the PISA baseline. A web player explains the score of every recommended song.",
    stack: ["Python", "PyTorch", "FastAPI", "React"],
    image: "/projects/reacta.png",
    github: "https://github.com/ZerefAintDie/sistem-rekomendasi",
  },
  {
    title: "Oelas: Aspect-Based Sentiment for Small Business Reviews",
    category: "ml",
    tag: "NLP",
    tagColor: "bg-violet-100 text-violet-700",
    desc: "Team entry for Data Competition 2026. A multi-head IndoBERT reads Google Maps reviews and scores sentiment on five aspects, reaching 0.651 macro-F1 against 0.548 for a TF-IDF baseline.",
    stack: ["Python", "IndoBERT", "PyTorch", "Transformers", "scikit-learn"],
    image: "/projects/oelas.png",
  },
  {
    title: "IHSG Volatility Forecasting: Multi-GARCH Transformer",
    category: "ml",
    tag: "Forecasting",
    tagColor: "bg-orange-100 text-orange-700",
    desc: "Undergraduate thesis research, in progress. Feeds GARCH, EGARCH and GJR-GARCH signals into a Transformer encoder to forecast volatility of the Indonesian stock index.",
    stack: ["Python", "PyTorch", "arch", "Optuna"],
    image: "/projects/ihsg.png",
  },
  {
    title: "Bitcoin Price Forecasting with SARIMA",
    category: "ml",
    tag: "Forecasting",
    tagColor: "bg-orange-100 text-orange-700",
    desc: "Time series workflow for BTC-USD covering decomposition, stationarity tests, residual diagnostics and a 30-day forecast. Test MAPE was 4.59%.",
    stack: ["Python", "statsmodels", "pandas", "yfinance"],
    image: "/projects/bitcoin.png",
  },
  {
    title: "Ngesteh Yuk: Supply Chain Dashboard",
    category: "data",
    tag: "Supply Chain",
    tagColor: "bg-sky-100 text-sky-700",
    desc: "Team project for a small food business in Surakarta. Tracks supply chain KPIs, forecasts daily portions and simulates safety stock. Linear regression cut the forecast error (MAE) from 4.24 to 2.92 portions compared with the owner's method, on synthetic data built from owner interviews.",
    stack: ["Next.js", "Tailwind CSS", "Linear Regression", "Decision Tree"],
    image: "/projects/ngestehyuk.png",
    demo: "https://ngestehyuk.vercel.app/",
    embed: "https://ngestehyuk.vercel.app/",
  },
  {
    title: "IMDB Dashboard: ETL and Interactive Visualization",
    category: "data",
    tag: "Dashboard",
    tagColor: "bg-amber-100 text-amber-700",
    desc: "ETL pipeline for IMDB data ingestion, transformation, and visualization, enabling insights into movie trends, ratings, and industry patterns.",
    stack: ["Python", "SQL", "Power BI"],
    image: "/projects/imdb_dashboard.png",
  },
  {
    title: "Nusantara Solution Analysis: SQL + Analytics",
    category: "data",
    tag: "SQL",
    tagColor: "bg-emerald-100 text-emerald-700",
    desc: "Analytics project centered on customer behavior analysis, segmentation, and insight extraction using SQL-driven workflows.",
    stack: ["SQL", "SQL Server", "Reporting"],
    image: "/projects/nusantara.png",
  },
  {
    title: "Superstore: RFM Customer Segmentation",
    category: "data",
    tag: "Analytics",
    tagColor: "bg-emerald-100 text-emerald-700",
    desc: "Sales exploration and customer segmentation on the Superstore dataset. Scores every customer by recency, frequency and monetary value, then groups them into segments such as Champions and Lost Customers.",
    stack: ["Python", "pandas", "Dash", "Plotly"],
    image: "/projects/superstore.png",
  },
  {
    title: "Lungsurin: Campus Secondhand Marketplace",
    category: "others",
    tag: "WEB APP",
    tagColor: "bg-rose-100 text-rose-700",
    desc: "Marketplace where Universitas Sebelas Maret (UNS) students buy and sell used items, from textbooks and lab gear to electronics and boarding room leases.",
    stack: ["Nuxt", "Vue", "Tailwind CSS"],
    image: "/projects/lungsurin.png",
    demo: "https://lungsurin.store/",
  },
  {
    title: "MHKorp: Knowledge Management System",
    category: 'others',
    tag: "WEB APP",
    tagColor: "bg-rose-100 text-rose-700",
    desc: "Web application for managing and sharing knowledge within the organization.",
    stack: ["Vite", "TypeScript", "JavaScript", "React"],
    image: "/projects/mhkorp.png",
    demo: "https://mhkorp.com/login",
  },
];
