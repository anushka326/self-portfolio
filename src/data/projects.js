/**
 * Projects Data Model - "Completed Quests"
 * Updated with Anushka Pise's verified projects:
 * Featured Projects 01-03: IntelliHire, TEXTA, FoodFresh AI.
 * Added: CarbonWise AI (with live deployed URL) & Scholarly Study Smart Agent.
 */

export const projects = [
  {
    id: "intellihire",
    questNumber: "QUEST 01",
    title: "IntelliHire",
    tagline: "AI Hiring and Ranking Intelligence Platform",
    description: "A full-stack AI recruitment platform that extracts job requirements and performs semantic resume matching and candidate ranking using Sentence Transformers and FAISS, generating explainable match scores with Gemini AI.",
    problemSolved: "Automates manual screening bottlenecks by semantically matching candidate resumes to complex role requirements with explainable AI scoring.",
    technologies: ["React", "Tailwind CSS", "FastAPI", "Python", "MongoDB", "FAISS", "Sentence Transformers", "Gemini API", "JWT"],
    features: [
      "Automated job requirement parsing and semantic candidate ranking",
      "High-speed vector similarity indexing with FAISS and Sentence Transformers",
      "Explainable match scores and detailed evaluation rationale via Gemini AI API",
      "JWT-authenticated recruiter dashboard with MongoDB persistence"
    ],
    github: "https://github.com/anushka326/IntelliHire",
    demo: null,
    status: "Completed",
    category: "AI & Full-Stack",
    themeColor: "yellow",
    accentHex: "#FFE49B",
    badgeLabel: "Featured AI Quest"
  },
  {
    id: "texta-rag",
    questNumber: "QUEST 02",
    title: "TEXTA — AI Document Retrieval using RAG",
    tagline: "End-to-End RAG Document Intelligence with Citations",
    description: "An end-to-end Retrieval-Augmented Generation document retrieval platform featuring PDF text extraction, OCR fallback, chunk-level embeddings, and cosine-similarity search with citation-backed answers.",
    problemSolved: "Enables instant, accurate extraction of domain knowledge from lengthy multi-page documents without hallucination through grounded RAG citations.",
    technologies: ["Python", "FastAPI", "React", "Node.js", "Express.js", "MongoDB", "Sentence Transformers", "FAISS", "Gemini 2.5 Flash", "Tesseract OCR"],
    features: [
      "PDF text extraction pipeline with Tesseract OCR fallback for scanned pages",
      "Chunk-level semantic embeddings with Sentence Transformers and FAISS vector indexing",
      "Citation-mapped question answering powered by Gemini 2.5 Flash",
      "Hybrid backend integration spanning FastAPI, Node.js, Express, and MongoDB GridFS"
    ],
    github: "https://github.com/anushka326/AI-Document-Retrieval-using-RAG",
    demo: null,
    status: "Completed",
    category: "AI & RAG",
    themeColor: "lavender",
    accentHex: "#DCCBFF",
    badgeLabel: "Best Presentation Award"
  },
  {
    id: "foodfresh-ai",
    questNumber: "QUEST 03",
    title: "FoodFresh AI",
    tagline: "Multimodal AI-Powered Food Intelligence Platform",
    description: "A full-stack AI platform integrating a hybrid computer vision pipeline for food detection and freshness classification, alongside machine-learning-based shelf-life prediction.",
    problemSolved: "Combats household and retail food waste through visual freshness classification, predictive expiry modeling, and smart conversational recipe recommendations.",
    technologies: ["Python", "FastAPI", "React 19", "PyTorch", "Hugging Face Transformers", "GroundingDINO", "SigLIP-2", "ResNet-18", "Scikit-learn", "Groq API", "Qwen", "SQLite", "JWT"],
    features: [
      "Hybrid vision pipeline combining GroundingDINO detection and SigLIP-2 image understanding",
      "Fine-tuned ResNet-18 neural classifier for visual freshness state assessment",
      "Machine learning regression model estimating remaining shelf life",
      "Conversational assistant powered by Qwen via Groq API for personalized recipes and storage advice"
    ],
    github: "https://github.com/anushka326/FoodFreshAI",
    demo: null,
    status: "Completed",
    category: "Multimodal AI & CV",
    themeColor: "mint",
    accentHex: "#BCE8D5",
    badgeLabel: "Multimodal Vision"
  },
  {
    id: "carbonwise-ai",
    questNumber: "QUEST 04",
    title: "CarbonWise AI",
    tagline: "Track. Reduce. Sustain. — Carbon Footprint Awareness Platform",
    description: "A modern, eco-friendly sustainability platform that calculates personal carbon footprints with transparent math equations, visualizes emission analytics, delivers Gemini AI coaching, and gamifies carbon reduction challenges.",
    problemSolved: "Removes abstraction around greenhouse gas emissions by providing transparent math formulas, category trend charts, What-If scenarios, and actionable eco-habits.",
    technologies: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Gemini API", "Recharts", "Framer Motion", "JWT"],
    features: [
      "Carbon footprint calculator with transparent formula breakdowns for transport, power, and diet",
      "Sustainability analytics dashboard visualizing daily emission trends and category distributions",
      "AI Coach powered by Gemini API providing What-If analysis and personalized reduction targets",
      "Gamified eco-challenges with daily checklists, flame streaks, points, and unlockable badges"
    ],
    github: "https://github.com/anushka326/CarbonWise-AI",
    demo: "https://carbon-wise-ai-six.vercel.app",
    status: "Completed",
    category: "AI & Sustainability",
    themeColor: "mint",
    accentHex: "#BCE8D5",
    badgeLabel: "Live Deployed Web App"
  },
  {
    id: "scholarly-agent",
    questNumber: "QUEST 05",
    title: "Scholarly — Study Smart Agent",
    tagline: "AI-Powered Academic Research & Study Intelligence Agent",
    description: "An intelligent autonomous study assistant and academic research agent designed to help students analyze course materials, generate structured study guides, summarize complex papers, and master key concepts through interactive Q&A.",
    problemSolved: "Accelerates academic research and revision by distilling complex papers and syllabi into interactive, structured study plans with guided AI tutoring.",
    technologies: ["React", "Tailwind CSS", "Python", "FastAPI", "LLMs", "AI Agents", "Vector Search"],
    features: [
      "Document and syllabus ingestion for personalized topic breakdowns and revision planning",
      "Contextual academic Q&A agent delivering step-by-step conceptual explanations",
      "Automated paper summarization, key takeaway extraction, and flashcard generation",
      "Responsive, accessible student workspace designed for continuous learning"
    ],
    github: "https://github.com/anushka326/scholarly-study-smart-agent",
    demo: null,
    status: "Completed",
    category: "AI & Academic Agents",
    themeColor: "lavender",
    accentHex: "#DCCBFF",
    badgeLabel: "Study Smart Agent"
  },
  {
    id: "aeroslot-scheduler",
    questNumber: "QUEST 06",
    title: "AeroSlot Scheduler",
    tagline: "Advanced Airport Slot Management & Scheduling Engine",
    description: "An advanced airport slot scheduling platform featuring a high-performance C++ algorithmic solver, Python-based AI modules, and a modern frontend dashboard for air traffic operations.",
    problemSolved: "Resolves conflicting flight runway allocations, optimizes slot utilization at congested airports, and prevents cascade delays during peak traffic windows.",
    technologies: ["C++", "Python", "AI", "Data Structures", "Algorithms"],
    features: [
      "High-performance C++ slot allocation algorithm with runway constraint solving",
      "Python AI modules predicting delay propagation and arrival buffers",
      "Automated flight conflict detection and slot alternative recommendations",
      "Interactive status dashboard with operational flight metrics"
    ],
    github: "https://github.com/anushka326/aeroslot-scheduler",
    demo: null,
    status: "Completed",
    category: "AI & Systems",
    themeColor: "yellow",
    accentHex: "#FFE49B",
    badgeLabel: "C++ & AI Engine"
  },
  {
    id: "symptoguard-ai",
    questNumber: "QUEST 07",
    title: "SymptoGuard AI",
    tagline: "Intelligent Healthcare Symptom Analysis Agent",
    description: "An intelligent healthcare triage assistant analyzing user-reported symptoms to suggest potential medical conditions, provide preventative lifestyle insights, and recommend when to consult a physician.",
    problemSolved: "Bridges the gap between physical discomfort and medical care by providing rational, safe, and structured symptom triage without misleading diagnoses.",
    technologies: ["Python", "Machine Learning", "NLP", "FastAPI", "Healthcare AI"],
    features: [
      "Interactive symptom questionnaire and multi-factor condition analysis",
      "Precautionary first-aid advice and doctor consultation recommendations",
      "Severity flagging system prioritizing urgent or high-risk symptom patterns",
      "Ethical medical disclaimer safeguards and privacy-conscious design"
    ],
    github: "https://github.com/Anushka326/Symptoms_guard_agent",
    demo: null,
    status: "Completed",
    category: "Healthcare AI",
    themeColor: "pink",
    accentHex: "#F7B8CC",
    badgeLabel: "Healthcare AI"
  },
  {
    id: "snapbudget-ocr",
    questNumber: "QUEST 08",
    title: "SnapBudget OCR",
    tagline: "Receipt Scanning & Smart Expense Tracking Application",
    description: "An OCR-based financial assistant that automatically parses physical and digital receipts, extracts itemized expense data with high precision, and categorizes monthly expenditures.",
    problemSolved: "Replaces manual budget entry with automated optical character recognition, cutting down tracking friction and delivering clear spending visibility.",
    technologies: ["React", "TypeScript", "Tesseract OCR", "Tailwind CSS", "ML"],
    features: [
      "Optical character recognition engine parsing merchant names, dates, and amounts",
      "Automated categorization algorithms for groceries, travel, dining, and utilities",
      "Monthly financial overview with spending breakdown charts and totals",
      "Responsive, clean UI with fast local data processing"
    ],
    github: "https://github.com/PratikshaDharne/hackarena26-CodeCrew",
    demo: null,
    status: "Completed",
    category: "Web & Machine Learning",
    themeColor: "mint",
    accentHex: "#BCE8D5",
    badgeLabel: "HackArena 2026"
  },
  {
    id: "image-captioning-system",
    questNumber: "QUEST 09",
    title: "Image Captioning System",
    tagline: "Assistive AI Vision & Audio Narration Platform",
    description: "An AI-powered assistive vision system designed to generate accurate, meaningful natural language captions for visual inputs to assist visually impaired individuals, paired with text-to-speech narration.",
    problemSolved: "Enables visually impaired individuals to perceive digital and real-world scenes through instant, accurate natural language audio descriptions.",
    technologies: ["Python", "CNN", "NLP", "Flask", "TTS", "OpenCV"],
    features: [
      "CNN deep feature extraction paired with encoder-decoder language modeling",
      "Context-aware descriptive sentence generation from complex scene images",
      "Integrated text-to-speech (TTS) engine for immediate audio playback",
      "Accessible web interface engineered for keyboard and screen-reader workflows"
    ],
    github: null,
    demo: null,
    status: "Completed",
    category: "AI & Computer Vision",
    themeColor: "lavender",
    accentHex: "#DCCBFF",
    badgeLabel: "Assistive AI"
  },
  {
    id: "novaexpense",
    questNumber: "QUEST 10",
    title: "NovaExpense",
    tagline: "Modern High-Performance Expense Management App",
    description: "A fast, streamlined personal finance tracker built with TypeScript and React, emphasizing clean state management, categorized transaction history, and responsive visual budgeting.",
    problemSolved: "Helps users maintain clear personal cashflow awareness through an intuitive, clutter-free budgeting experience.",
    technologies: ["TypeScript", "React", "Tailwind CSS", "Data Analytics"],
    features: [
      "Structured transaction logging with fast multi-criteria filtering",
      "Dynamic visual analytics illustrating categorical cash flow",
      "Budget limit alerts to prevent overspending in target categories",
      "Polished modern UI with keyboard accessibility"
    ],
    github: "https://github.com/Anushka326/NovaExpense",
    demo: null,
    status: "Completed",
    category: "Web Development",
    themeColor: "yellow",
    accentHex: "#FFE49B",
    badgeLabel: "TypeScript & React"
  }
];
