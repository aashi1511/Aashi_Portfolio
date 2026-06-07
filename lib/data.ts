import { assetPath } from "@/lib/site";

export const profile = {
  name: "Aashi Sharma",
  firstName: "Aashi",
  roles: [
    "Data Scientist",
    "AI / ML Engineer",
    "GenAI & LLM Builder",
    "Data Engineer",
  ],
  headline:
    "Data Scientist & AI Engineer building LLM-powered systems, data pipelines, and analytics that turn complex data into trusted decisions.",
  location: "Bloomington, Indiana · USA",
  status: "Open to full-time roles · 2026",
  email: "aashisharma7334@gmail.com",
  phone: "+1 (812) 742-2770",
  links: {
    linkedin: "https://linkedin.com/in/aashi-sharma-802324217",
    github: "https://github.com/aashi1511",
    portfolio: "https://aashi1511.github.io/portfolio",
    resume: assetPath("/Aashi_Sharma_Resume.pdf"),
  },
  shortBio:
    "Data Scientist and AI Engineer specializing in machine learning, NLP, Generative AI, RAG systems, and scalable data workflows.",
  longBio:
    "I'm a Data Scientist and AI/ML Engineer who bridges AI research, engineering, analytics, and product delivery. My work spans scalable BART-based feature extraction on 100K+ nonprofit records, causal-inference pipelines for U.S. food-insecurity research, RAG-based academic assistants, SQL LLM agents, healthcare analytics dashboards, and full-stack data applications. I combine Python, SQL, machine learning, Generative AI, prompt engineering, and data engineering to transform messy data into trustworthy products and insight.",
  pitch:
    "I build AI-powered and data-driven systems that transform complex data into reliable decisions — LLM pipelines, RAG systems, causal inference, ETL workflows, and analytics dashboards with measurable impact.",
};

export const metrics = [
  { value: 100, suffix: "K+", label: "Nonprofit records processed" },
  { value: 70, suffix: "%", label: "Manual effort reduced" },
  { value: 50, suffix: "%", label: "Faster AI retrieval" },
  { value: 50, suffix: "+", label: "Students mentored" },
];

export const education = [
  {
    school: "Indiana University Bloomington",
    degree: "Master of Science in Data Science",
    dates: "Aug 2024 – May 2026",
    location: "Bloomington, IN",
    gpa: "3.71 / 4.0",
    coursework: [
      "Applied Machine Learning",
      "Statistical Learning",
      "Elements of AI",
      "Large Language Models",
      "Big Data Management",
      "Data Visualization",
    ],
  },
  {
    school: "Vellore Institute of Technology",
    degree: "B.Tech, Computer Science Engineering",
    dates: "Sept 2020 – Jul 2024",
    location: "Vellore, India",
    gpa: "8.3 / 10",
    coursework: [
      "Data Structures & Algorithms",
      "Database Systems",
      "Machine Learning",
      "Information Security",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export type Experience = {
  role: string;
  org: string;
  location: string;
  dates: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineering Team Lead",
    org: "Product Management Club, Indiana University",
    location: "Bloomington, IN",
    dates: "Feb 2026 – Present",
    current: true,
    highlights: [
      "Lead the engineering workstream for a student product team, translating product requirements into technical plans and sprint deliverables.",
      "Coordinate with PM/design partners to scope features, manage GitHub issues and pull requests, and ship clean, well-documented code.",
    ],
    tags: ["Leadership", "GitHub", "Agile", "Product"],
  },
  {
    role: "Research Assistant",
    org: "Indiana University Bloomington",
    location: "Bloomington, IN",
    dates: "Present",
    current: true,
    highlights: [
      "Designed the information architecture, sitemap, and content framework for a public health outreach platform, improving accessibility to healthcare, recovery, and testing resources for underserved communities across Eastern Indiana.",
      "Evaluated CMS platforms and contributed to planning a secure, multi-user data management system for tracking participant outcomes, supporting data-driven decision-making while maintaining privacy and compliance requirements.",
    ],
    tags: ["Information Architecture", "CMS Evaluation", "Public Health", "Data Privacy"],
  },
  {
    role: "Data Scientist",
    org: "Project 990",
    location: "Bloomington, IN",
    dates: "Sep 2025 – Present",
    current: true,
    highlights: [
      "Reduced manual data processing effort by 70% by building reusable ML/NLP pipelines using BART zero-shot classification, prompt design, and HPC/Slurm distributed job arrays across 100K+ nonprofit records.",
      "Engineered a DAG-based causal-inference pipeline integrating multi-source county-level datasets to quantify nonprofit funding's impact on U.S. food insecurity.",
      "Built predictive, statistical, and anomaly-detection (HBOS) workflows and structured unstructured nonprofit text into dashboard-ready outputs.",
    ],
    tags: ["BART", "NLP", "Causal Inference", "HPC/Slurm", "Python"],
  },
  {
    role: "Research Assistant — Performing Pragmatics Web Framework",
    org: "Indiana University Bloomington",
    location: "Bloomington, IN",
    dates: "Dec 2025 – Present",
    current: true,
    highlights: [
      "Structured and integrated multilingual L2 pragmatics datasets into a scalable educational web platform for instructors, learners, and researchers.",
      "Improved content organization, retrieval efficiency, and usability through structured data workflows, backend integration, and documentation.",
    ],
    tags: ["Data Integration", "Web Platform", "Documentation"],
  },
  {
    role: "Associate Instructor — Elements of Artificial Intelligence",
    org: "Indiana University Bloomington",
    location: "Bloomington, IN",
    dates: "Aug 2025 – Dec 2025",
    highlights: [
      "Mentored 50+ students in AI, machine learning, model development, evaluation, debugging, and statistical concepts.",
      "Simplified complex AI/ML topics and improved assignment quality through structured labs and targeted technical feedback.",
    ],
    tags: ["Teaching", "AI/ML", "Mentorship"],
  },
  {
    role: "Data Science Intern / Full Stack Developer",
    org: "Shreejee Infosolution Pvt. Ltd.",
    location: "Indore, India",
    dates: "Mar 2023 – Jun 2023",
    highlights: [
      "Improved KPI tracking efficiency and data accessibility by 30% by building interactive dashboards, automated reporting workflows, SQL queries, and reusable scripts.",
      "Reduced 10+ hours of weekly manual reporting by developing ETL workflows, data-processing scripts, and reusable analytics reports for business teams.",
    ],
    tags: ["Power BI", "SQL", "ETL", "Python"],
  },
  {
    role: "Data Science & Machine Learning Intern",
    org: "SmartInternz",
    location: "Remote",
    dates: "May 2023 – Jul 2023",
    highlights: [
      "Increased user engagement by 25% by building and deploying an end-to-end recommendation system using Python, Flask, TF-IDF, cosine similarity, and NLP preprocessing.",
      "Improved recommendation quality and response reliability by optimizing preprocessing, similarity scoring, and backend pipeline architecture.",
    ],
    tags: ["Recommender Systems", "Flask", "NLP", "MySQL"],
  },
];

export type Project = {
  title: string;
  category: "GenAI / LLM" | "Data Science" | "Data Engineering" | "Analytics / BI" | "Full Stack" | "Security";
  period: string;
  blurb: string;
  impact: string;
  tech: string[];
  featured?: boolean;
  metricChip?: string;
};

export const projects: Project[] = [
  {
    title: "Project 990 — LLM/BART Feature Pipeline",
    category: "GenAI / LLM",
    period: "2025 – Present",
    blurb:
      "Scalable distributed pipeline processing 100K+ IRS Form 990 nonprofit records, extracting domain features from unstructured text with BART zero-shot classification on HPC/Slurm job arrays.",
    impact: "Reduced manual processing effort by 70% with reusable feature-extraction workflows.",
    tech: ["Python", "BART", "Zero-shot NLP", "HPC/Slurm", "Prompt Engineering"],
    featured: true,
    metricChip: "70% effort ↓",
  },
  {
    title: "TA Lite — AI-Powered Academic Assistant",
    category: "GenAI / LLM",
    period: "Jan – May 2025",
    blurb:
      "RAG-based assistant for academic Q&A and summarization that transforms unstructured documents into searchable knowledge with context-aware retrieval and reranking.",
    impact: "Improved answer accuracy by 30% and reduced retrieval time by 50%.",
    tech: ["LangChain", "FAISS", "Embeddings", "RAG", "LLMs"],
    featured: true,
    metricChip: "50% faster retrieval",
  },
  {
    title: "Food Insecurity Causal Inference",
    category: "Data Science",
    period: "2025 – Present",
    blurb:
      "DAG-based causal-inference pipeline integrating grants, food insecurity, rurality, demographics, and economic data to quantify the impact of nonprofit funding across U.S. counties.",
    impact: "Produced analysis-ready, interpretable outputs for evidence-based policy decisions.",
    tech: ["Python", "R", "DAG Modeling", "Regression", "Causal Inference"],
    featured: true,
    metricChip: "County-level US data",
  },
  {
    title: "SQL LLM Agent",
    category: "GenAI / LLM",
    period: "Jul – Sep 2024",
    blurb:
      "Natural-language-to-SQL agent letting non-technical users query databases in plain English, with validation and error-handling workflows.",
    impact: "Reduced manual SQL effort and improved query-generation reliability.",
    tech: ["LLaMA 3", "Hugging Face", "MongoDB", "Prompt Engineering"],
  },
  {
    title: "Predictive Health Risk Insights Study",
    category: "Data Science",
    period: "Aug – Dec 2025",
    blurb:
      "Predictive ML and time-series models identifying disease-risk trends across U.S. states, integrating clinical, environmental, and behavioral datasets.",
    impact: "Reduced time-to-insight via stakeholder-ready Power BI dashboards.",
    tech: ["Python", "Time Series", "ML", "Power BI"],
  },
  {
    title: "Air Quality & Asthma Outcomes (California)",
    category: "Data Science",
    period: "Aug – Dec 2025",
    blurb:
      "Reproducible R pipelines analyzing county-level PM2.5, ozone, and asthma ED-visit data with spatial and time-series analysis.",
    impact: "Surfaced significant pollutant–asthma relationships; datasets organized in PostgreSQL.",
    tech: ["R", "GIS", "Regression", "PostgreSQL"],
  },
  {
    title: "HBOS Anomaly Detection",
    category: "Data Engineering",
    period: "2025 – Present",
    blurb:
      "Histogram-based outlier scoring on analytical pipeline metrics across a multi-million-row U.S. dataset, grouping anomalies by state and sector.",
    impact: "Identified ~30K anomalies and routed patterns to downstream quality review.",
    tech: ["Python", "HBOS", "Anomaly Detection", "Data Quality"],
  },
  {
    title: "Passenger Satisfaction Dashboard",
    category: "Analytics / BI",
    period: "2024 – 2025",
    blurb:
      "Interactive airline analytics dashboards examining satisfaction by delays, travel class, service quality, and operational factors.",
    impact: "Delivered stakeholder-ready insights into satisfaction drivers.",
    tech: ["Power BI", "DAX", "Power Query", "SQL", "Python"],
  },
  {
    title: "HealSync — Healthcare Records Manager",
    category: "Full Stack",
    period: "Jan – May 2025",
    blurb:
      "Full-stack healthcare records system for patients, doctors, admissions, and records with CRUD workflows, validation, and REST-style backend.",
    impact: "Database-backed forms and structured SQL queries across the patient lifecycle.",
    tech: ["Python", "Flask", "React", "MySQL", "REST APIs"],
  },
  {
    title: "Network Security Chat Application",
    category: "Security",
    period: "2023 – 2024",
    blurb:
      "Encrypted real-time chat integrating RSA + AES with hardened authentication and vulnerability controls.",
    impact: "Reduced data-breach risk by 25% and strengthened protection against interception.",
    tech: ["Python", "RSA", "AES", "Socket Programming"],
  },
];

export const skillGroups = [
  {
    name: "AI, ML & Analytics",
    skills: ["Machine Learning", "Deep Learning", "NLP", "Predictive Modeling", "Causal Inference", "Time Series", "Anomaly Detection", "Feature Engineering", "Model Evaluation", "Geospatial Analysis"],
  },
  {
    name: "Generative AI & LLMs",
    skills: ["GPT", "LLaMA", "BART", "Mistral", "RAG Pipelines", "LangChain", "Embeddings", "FAISS", "Prompt Engineering", "Fine-tuning", "AI Agents", "LLM Evaluation"],
  },
  {
    name: "Programming",
    skills: ["Python", "SQL", "R", "JavaScript", "TypeScript", "Java", "MATLAB", "Bash", "HTML/CSS"],
  },
  {
    name: "Data Engineering",
    skills: ["ETL / ELT", "Data Pipelines", "Apache Spark", "PySpark", "Airflow", "Snowflake", "Hadoop", "Data Modeling", "Data Validation", "HPC / Slurm"],
  },
  {
    name: "Data Science Libraries",
    skills: ["Pandas", "NumPy", "scikit-learn", "TensorFlow", "PyTorch", "SciPy", "Matplotlib", "Seaborn", "Plotly"],
  },
  {
    name: "Databases & Cloud",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "NoSQL", "Snowflake", "AWS", "Azure", "GCP", "Microsoft Fabric"],
  },
  {
    name: "Visualization & BI",
    skills: ["Power BI", "Tableau", "Streamlit", "Plotly", "DAX", "Power Query", "KPI Reporting"],
  },
  {
    name: "Software & DevOps",
    skills: ["Flask", "FastAPI", "React", "Node.js", "REST APIs", "Git / GitHub", "Docker", "CI/CD", "Agile / Scrum"],
  },
];

export const certifications = [
  { name: "Microsoft Azure AI Fundamentals", issuer: "Microsoft", verified: true },
  { name: "IIT Public Speaking Certification", issuer: "IIT", verified: true },
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
