/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit everything here.
 *  All text, links, projects, timeline and testimonials on the
 *  website come from this single file. Replace the dummy data
 *  with your real information and the whole site updates.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'Tanvir',
  fullName: 'Tanvir Hasan',
  alias: 'creative developer',
  role: 'AI Engineer & Creative Developer',
  location: 'Based in Dhaka, Bangladesh. Working worldwide.',
  email: 'hello@tanvir.dev',
  phone: '+880 1700 000 000',
  cvUrl: '/my-cv.pdf',
  availability: 'Available for new projects — 2027',
  year: new Date().getFullYear(),
  socials: {
    instagram: 'https://instagram.com/',
    linkedin: 'https://linkedin.com/',
    github: 'https://github.com/mrtanviir',
    dribbble: 'https://dribbble.com/',
  },
}

export const hero = {
  greeting: "I'm Tanvir,",
  italic: 'creative developer.',
  intro:
    'AI Engineer & Creative Developer based in Dhaka, working worldwide. I build intelligent systems, immersive 3D websites, mobile apps and automation workflows.',
}

/** Client / brand names shown in the scrolling marquee. */
export const clients = ['NEBULA', 'AURORA', 'ORBIT', 'LUMEN', 'PULSE', 'VERTEX', 'KINETIC', 'MONOLITH']

export const projectCategories = [
  'ML Foundation',
  'ML Engineering',
  'Generative AI',
  'Agentic AI',
  'Production Agentic AI',
] as const

export type ProjectCategory = (typeof projectCategories)[number]

export type Project = {
  slug: string
  category: ProjectCategory
  title: string
  year: string
  client: string
  role: string
  tags: string[]
  cover: string
  accent: string
  summary: string
  challenge: string
  solution: string
  results: { value: string; label: string }[]
  gallery: string[]
  liveUrl?: string
  githubUrl?: string
}

export const projects: Project[] = [
  // 1) Sentiment Analysis → ML Foundation
  {
    slug: 'sentimentflow-nlp',
    category: 'ML Foundation',
    title: 'SentimentFlow — News Sentiment Analyzer',
    year: '2025',
    client: 'ML Foundation Project',
    role: 'NLP · DistilBERT · FastAPI · Streamlit',
    tags: ['ML Foundation', 'DistilBERT'],
    cover: '/images/projects/cover-sentimentflow.svg',
    accent: '#8df542',
    summary:
      'End-to-end NLP sentiment pipeline ingesting raw text, news URLs, and CSV batches through Hugging Face DistilBERT, FastAPI, and Streamlit.',
    challenge:
      'Analyzing sentiment across raw articles and multi-URL CSV datasets manually is slow and error-prone, while naive scripts lack clean ETL, lazy model loading, and interactive visual diagnostics.',
    solution:
      'Built a decoupled ETL and inference pipeline using newspaper3k + NLTK tokenization, lazy-loaded DistilBERT behind FastAPI (/analyze & /batch), and a Streamlit dashboard with confidence histograms and sentence-level breakdowns.',
    results: [
      { value: 'DistilBERT', label: 'Transformer backbone' },
      { value: '3', label: 'Input modes (Text · URL · CSV)' },
      { value: '2', label: 'FastAPI endpoints (/analyze, /batch)' },
    ],
    gallery: ['/images/projects/detail-sentimentflow.svg', '/images/projects/cover-sentimentflow.svg'],
    githubUrl: 'https://github.com/mrtanviir/sentimentflow-nlp-pipeline',
  },

  // 2) Customer Churn → ML Engineering
  {
    slug: 'customer-churn-ml',
    category: 'ML Engineering',
    title: 'Customer Churn Prediction & Explainability',
    year: '2025',
    client: 'ML Engineering Project',
    role: 'XGBoost · SHAP · FastAPI · Docker · CI',
    tags: ['ML Engineering', 'XGBoost & SHAP'],
    cover: '/images/projects/cover-churn-ml.svg',
    accent: '#8df542',
    summary:
      'Reproducible tabular ML system predicting Telco customer churn with leakage-safe preprocessing, 5-fold CV benchmarking, SHAP explainability, FastAPI serving, Pytest CI, and Docker.',
    challenge:
      'Many tabular churn models suffer from preprocessing data leakage, untuned default 0.50 decision thresholds, and black-box predictions without actionable retention drivers.',
    solution:
      'Engineered a leakage-safe scikit-learn + XGBoost pipeline benchmarked against Logistic Regression and Random Forest, tuned out-of-fold decision threshold to 0.34 for high recall, added SHAP + permutation importance, and packaged with FastAPI, pytest, and Docker.',
    results: [
      { value: '0.8486', label: 'Holdout ROC-AUC (XGBoost)' },
      { value: '73.7%', label: 'Churn Recall @ 0.34 threshold' },
      { value: '0.6585', label: 'Holdout PR-AUC (5-fold CV)' },
    ],
    gallery: ['/images/projects/detail-churn-ml.svg', '/images/projects/cover-churn-ml.svg'],
    githubUrl: 'https://github.com/mrtanviir/telco-churn-mlops-api',
  },

  // 3) RAG Assistant → Generative AI
  {
    slug: 'rag-document-assistant',
    category: 'Generative AI',
    title: 'RAG Document Assistant API',
    year: '2026',
    client: 'Generative AI Project',
    role: 'FastAPI · PostgreSQL pgvector · Groq · JWT',
    tags: ['Generative AI', 'pgvector RAG'],
    cover: '/images/projects/cover-rag-assistant.svg',
    accent: '#8df542',
    summary:
      'Production-oriented multi-tenant Retrieval-Augmented Generation API for TXT/PDF Q&A with PostgreSQL pgvector, Sentence Transformers, Groq LLMs, and JWT + Argon2 authentication.',
    challenge:
      'Basic RAG prototypes ignore multi-user data isolation, duplicate ingestion, file-size guardrails, and verifiable source chunk citations needed in real enterprise settings.',
    solution:
      'Implemented a FastAPI + PostgreSQL/pgvector service featuring JWT (HS256) auth, Argon2 password hashing, per-user isolated document retrieval, 10 MB upload limits, Groq LLM synthesis with returned source chunks, pytest coverage, and Docker Compose deployment.',
    results: [
      { value: 'pgvector', label: 'PostgreSQL vector store' },
      { value: 'Argon2', label: 'JWT + per-user isolation' },
      { value: '10 MB', label: 'Upload & dedup guardrails' },
    ],
    gallery: ['/images/projects/detail-rag-assistant.svg', '/images/projects/cover-rag-assistant.svg'],
    githubUrl: 'https://github.com/mrtanviir/pgvector-rag-document-api',
  },

  // 4) Multi-Agent Research → Agentic AI
  {
    slug: 'multi-agent-research',
    category: 'Agentic AI',
    title: 'Multi-Agent Research Assistant',
    year: '2026',
    client: 'Agentic AI Project',
    role: 'LangGraph · 5-Agent Loop · OpenAI & Ollama',
    tags: ['Agentic AI', 'LangGraph'],
    cover: '/images/projects/cover-multi-agent.svg',
    accent: '#8df542',
    summary:
      'Five-agent LangGraph research system (Planner, Researcher, Critic, Reflector, Writer) synthesizing web, arXiv, and PDF sources into cited reports with hybrid cloud/local LLMs.',
    challenge:
      'Single-prompt LLM research hallucinates citations, misses recent academic papers, and wastes expensive cloud tokens summarizing raw web pages.',
    solution:
      'Orchestrated a safety-bounded LangGraph pipeline combining parallel DuckDuckGo + arXiv + PDF retrieval, source credibility scoring, local Ollama summarization for low-cost extraction, and cloud reasoning models for planning, critique, and final cited Markdown/PDF synthesis.',
    results: [
      { value: '5', label: 'Specialized LangGraph agents' },
      { value: '3', label: 'Source streams (Web · arXiv · PDF)' },
      { value: '60s', label: 'Bounded timeout & loop guard' },
    ],
    gallery: ['/images/projects/detail-multi-agent.svg', '/images/projects/cover-multi-agent.svg'],
    githubUrl: 'https://github.com/mrtanviir/langgraph-multi-agent-researcher',
  },

  // 5) Customer Support Agent → Production Agentic AI
  {
    slug: 'customer-support-triage-agent',
    category: 'Production Agentic AI',
    title: 'Customer Support Triage Agent',
    year: '2026',
    client: 'Production Agentic AI Project',
    role: 'LangGraph · Chroma RAG · ReAct · LangSmith · MCP',
    tags: ['Production Agentic AI', 'LangSmith & MCP'],
    cover: '/images/projects/cover-support-triage.svg',
    accent: '#8df542',
    summary:
      'Observable LangGraph StateGraph that classifies inbound support tickets, routes between ChromaDB RAG and a ReAct tool sub-agent, scores confidence, and auto-escalates to humans.',
    challenge:
      'Production support agents fail silently when tickets are vague or ambiguous — requiring explicit state routing, tool verification, human-in-the-loop escalation, and full node-level tracing.',
    solution:
      'Built a branching LangGraph StateGraph powered by Claude with category-filtered ChromaDB retrieval for scoped billing/technical tickets, a 3-tool ReAct sub-agent for vague tickets, confidence-gated human review, full LangSmith traces, and an MCP server example.',
    results: [
      { value: '4', label: 'Explicit StateGraph nodes' },
      { value: '3', label: 'ReAct diagnostic tools + MCP' },
      { value: '100%', label: 'LangSmith node traceability' },
    ],
    gallery: ['/images/projects/detail-support-triage.svg', '/images/projects/triage-langsmith-trace.png'],
    githubUrl: 'https://github.com/mrtanviir/langgraph-support-triage-agent',
  },
]

export const services = [
  {
    id: '01',
    title: 'AI & Agentic',
    italic: 'systems',
    short: 'Intelligent workflows that actually ship.',
    description:
      'I build production ML models, RAG pipelines and autonomous multi-agent systems using PyTorch, LangGraph and modern LLM tooling — backed by clean APIs and n8n automation.',
    listTitle: 'From data & prompts to autonomous pipelines:',
    items: [
      'Custom ML / Deep Learning & Computer Vision models',
      'Gen AI RAG systems with strict citation grounding',
      'Multi-agent orchestration (LangGraph, CrewAI, tool calling)',
      'n8n workflow automation connecting CRM, Slack & APIs',
      'FastAPI inference backends and evaluation harnesses',
    ],
    project: 'customer-support-triage-agent',
  },
  {
    id: '02',
    title: 'Web & 3D',
    italic: 'experiences',
    short: 'Fast, immersive, built to stand out.',
    description:
      'I build interactive websites and web apps with React, Next.js, Three.js and Framer Motion — engineered for 60fps smoothness, responsive layouts and memorable visual identity.',
    listTitle: 'From Figma direction to live production:',
    items: [
      'Custom React / Next.js & TypeScript development',
      'WebGL, GLSL shaders & Three.js 3D scenes',
      'Framer Motion & Lenis scroll choreography',
      'Performance, SEO and accessibility optimisation',
      'Launch and scalable CMS integration',
    ],
    project: 'rag-document-assistant',
  },
  {
    id: '03',
    title: 'Apps &',
    italic: 'product design',
    short: 'Interfaces that feel obvious.',
    description:
      'I organise user journeys, prototype interactive screens in Figma and develop cross-platform mobile and web applications focused on clarity and everyday delight.',
    listTitle: 'From first sketch to App Store / Web launch:',
    items: [
      'UX research, user flows and Figma design systems',
      'Cross-platform mobile apps & responsive web apps',
      'Two rounds of refinement and developer handoff',
      'Real-time data dashboards and interactive charts',
      'Post-delivery support and iteration',
    ],
    project: 'customer-churn-ml',
  },
]

export const process = [
  { step: '01', title: 'Discover', text: 'We talk about goals, audience and constraints. I ask a lot of questions.' },
  { step: '02', title: 'Define', text: 'A clear brief, architecture and moodboard so we agree on the direction early.' },
  { step: '03', title: 'Design', text: 'High-fidelity screens, prototypes and system architecture refined together.' },
  { step: '04', title: 'Develop', text: 'Pixel-perfect build, AI pipelines, motion and 3D — tested on every device.' },
  { step: '05', title: 'Launch', text: 'Deployment, automation monitoring, handoff and ongoing support.' },
]

export const testimonials = [
  {
    quote:
      'Tanvir brought our vision to life better than we imagined. He asked the right questions, understood our expectations and delivered a site that our customers keep complimenting.',
    name: 'Sarah Mitchell',
    role: 'Founder · Nebula Financial',
  },
  {
    quote:
      'Rare mix of AI engineer and creative developer. The 3D experience and automation he built looked incredible and still scored 98 on Lighthouse.',
    name: 'Daniel Okafor',
    role: 'CTO · Orbit Labs',
  },
  {
    quote:
      'Our n8n automation pipeline saved our team over 12 hours every single week. Clean architecture, zero headaches.',
    name: 'Nadia Rahman',
    role: 'Operations Lead · Agency Studio',
  },
]

export const awards = [
  { org: 'Awwwards', title: 'Honorable Mention', year: '2026' },
  { org: 'CSS Design Awards', title: 'Website of the Day', year: '2025' },
  { org: 'University Capstone', title: 'Best AI & Interactive Thesis', year: '2025' },
]

export type SkillCategory = {
  id: string
  title: string
  subtitle: string
  items: { name: string; icon: string; badge: string }[]
}

export const skillGroups: SkillCategory[] = [
  {
    id: '01',
    title: 'Frontend & Motion',
    subtitle: 'High-craft interfaces & fluid choreography',
    items: [
      { name: 'React', icon: 'react', badge: 'UI Core' },
      { name: 'Next.js', icon: 'nextjs', badge: 'Full-stack' },
      { name: 'TypeScript', icon: 'typescript', badge: 'Type-safe' },
      { name: 'Tailwind CSS', icon: 'tailwind', badge: 'Styling' },
      { name: 'Framer Motion', icon: 'motion', badge: 'Motion' },
    ],
  },
  {
    id: '02',
    title: '3D, WebGL & Design',
    subtitle: 'Interactive worlds & art direction',
    items: [
      { name: 'Three.js / R3F', icon: 'threejs', badge: '3D Engine' },
      { name: 'WebGL / GLSL', icon: 'webgl', badge: 'Shaders' },
      { name: 'Blender', icon: 'blender', badge: '3D Modeling' },
      { name: 'Figma', icon: 'figma', badge: 'UI / UX' },
    ],
  },
  {
    id: '03',
    title: 'AI / ML / Deep Learning',
    subtitle: 'Predictive models & computer vision',
    items: [
      { name: 'Python', icon: 'python', badge: 'Core AI' },
      { name: 'PyTorch', icon: 'pytorch', badge: 'Deep Learning' },
      { name: 'TensorFlow', icon: 'tensorflow', badge: 'Neural Nets' },
      { name: 'Scikit-learn', icon: 'sklearn', badge: 'Classical ML' },
      { name: 'OpenCV', icon: 'opencv', badge: 'Vision' },
    ],
  },
  {
    id: '04',
    title: 'Gen AI & Agentic AI',
    subtitle: 'RAG systems & autonomous multi-agents',
    items: [
      { name: 'OpenAI API', icon: 'openai', badge: 'LLM / Vision' },
      { name: 'Claude / Anthropic', icon: 'claude', badge: 'Reasoning' },
      { name: 'LangChain', icon: 'langchain', badge: 'RAG' },
      { name: 'LangGraph', icon: 'langgraph', badge: 'Agents' },
      { name: 'Hugging Face', icon: 'huggingface', badge: 'Open Models' },
    ],
  },
  {
    id: '05',
    title: 'n8n & Automation Tools',
    subtitle: 'End-to-end business & AI orchestration',
    items: [
      { name: 'n8n', icon: 'n8n', badge: 'Workflows' },
      { name: 'Webhooks & APIs', icon: 'webhooks', badge: 'Integrations' },
      { name: 'FastAPI', icon: 'fastapi', badge: 'AI APIs' },
    ],
  },
  {
    id: '06',
    title: 'Backend & Infrastructure',
    subtitle: 'Scalable APIs, data & deployment',
    items: [
      { name: 'Node.js', icon: 'nodejs', badge: 'Runtime' },
      { name: 'Supabase', icon: 'supabase', badge: 'Postgres / Auth' },
      { name: 'Docker', icon: 'docker', badge: 'Containers' },
      { name: 'Git & GitHub', icon: 'git', badge: 'Version Control' },
    ],
  },
]

export const about = {
  portrait: '/tanvir-black.png',
  studioPortrait: '/images/about/hero-bg.jpg',
  introBio:
    'My name is Tanvir Hasan. I’m an AI Engineer & Creative Developer based in Dhaka. My work ranges from Deep Learning and Agentic AI systems to 3D WebGL websites, mobile apps and n8n automations.',
  storyTitle: 'Before code,',
  storyItalic: 'there was curiosity.',
  story: [
    'It started when I was twelve. I wanted to understand how software and intelligence work under the hood, so I taught myself to design interfaces, write code and experiment with machine learning.',
    'Today I work right at the intersection of AI engineering, automation and creative web development — building everything from Deep Learning models and Agentic AI systems to 3D websites and n8n workflows.',
  ],
  stats: [
    { value: '5', label: 'AI / ML Production Systems' },
    { value: '5', label: 'Engineering Tracks' },
    { value: '26+', label: 'Core Technologies' },
    { value: '100%', label: 'End-to-End Shipped' },
  ],
}

export type TimelineItem = {
  year: string
  date: string
  type: string
  place: string
  title: string
  role: string
  text: string
}

export const timeline: TimelineItem[] = [
  {
    year: '2021',
    date: 'Jan 2021 – Dec 2024',
    type: 'University',
    place: 'Dhaka',
    title: 'B.Sc. in Computer Science & Engineering',
    role: 'AI, Algorithms & Software Engineering',
    text: 'Built university capstone projects in 3D campus wayfinding, constraint optimization, and deep learning computer vision.',
  },
  {
    year: '2023',
    date: 'Jun – Dec 2023',
    type: 'Internship',
    place: 'Dhaka',
    title: 'Pixel Forge Studio',
    role: 'UI & Creative Front-end Developer',
    text: 'Designed responsive web interfaces in Figma and built interactive React landing pages for growing digital brands.',
  },
  {
    year: '2024',
    date: 'Jan – Dec 2024',
    type: 'Engineering',
    place: 'Remote',
    title: 'Northwind Digital & AI Labs',
    role: 'Full-stack & ML Developer',
    text: 'Shipped full-stack SaaS dashboards, mobile apps, and predictive ML pipelines with Python, FastAPI and React.',
  },
  {
    year: '2025',
    date: 'Jan 2025 – Present',
    type: 'Independent',
    place: 'Worldwide',
    title: 'Creative Dev, Agentic AI & Automation',
    role: 'AI Engineer & Creative Developer',
    text: 'Building Gen AI RAG platforms, LangGraph multi-agent workflows, n8n automations, and WebGL-powered brand experiences.',
  },
  {
    year: '2026',
    date: '2026',
    type: 'Recognition',
    place: 'Global',
    title: 'Awwwards & Open-Source Impact',
    role: 'WebGL & Agentic AI Showcase',
    text: 'Recognised for combining interactive 3D engineering with practical AI and automation systems.',
  },
]

export const contactInterests = [
  'AI / ML / DL',
  'Gen AI & Agentic AI',
  'n8n Automation Tools',
  'Websites & 3D WebGL',
  'Mobile & Web Apps',
  'University / Research Collab',
]

/** Navbar order: About first, then Work, Approach, Contact. */
export const nav = [
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/work' },
  { label: 'Approach', to: '/approach' },
  { label: 'Contact', to: '/contact' },
]
