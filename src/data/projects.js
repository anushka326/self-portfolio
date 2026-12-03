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
    shortDescription: "Semantic AI recruitment platform matching resumes to roles with FAISS vector search and explainable Gemini AI scoring.",
    description: "A full-stack AI recruitment platform that extracts job requirements and performs semantic resume matching and candidate ranking using Sentence Transformers and FAISS, generating explainable match scores with Gemini AI.",
    problem: "Manual resume screening is slow and struggles to evaluate semantic fit against complex role requirements.",
    solution: "Built a full-stack recruitment platform combining Sentence Transformers, FAISS vector indexing, and Gemini AI to match and rank candidates semantically.",
    result: "Delivers ranked candidate shortlists with explainable match scores inside a JWT-authenticated recruiter dashboard backed by MongoDB.",
    metrics: [
      { label: "Screening Speedup", value: "TODO: add real metric" },
      { label: "Resumes Indexed", value: "TODO: add real metric" },
      { label: "Match Relevance", value: "TODO: add real metric" }
    ],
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
    shortDescription: "Citation-backed RAG document intelligence platform with PDF parsing, Tesseract OCR fallback, and FAISS semantic search.",
    description: "An end-to-end Retrieval-Augmented Generation document retrieval platform featuring PDF text extraction, OCR fallback, chunk-level embeddings, and cosine-similarity search with citation-backed answers.",
    problem: "Finding verified answers inside lengthy or scanned multi-page PDFs manually is time-consuming and prone to LLM hallucination without source grounding.",
    solution: "Engineered an end-to-end RAG pipeline using PDF parsing, Tesseract OCR fallback, Sentence Transformers, FAISS cosine search, and Gemini 2.5 Flash.",
    result: "Produces citation-backed answers across FastAPI, Node.js, and MongoDB GridFS, earning Best Presentation recognition at the ICSMRK Conference.",
    metrics: [
      { label: "Conference Honor", value: "Best Presentation" },
      { label: "Retrieval Accuracy", value: "TODO: add real metric" },
      { label: "Query Latency", value: "TODO: add real metric" }
    ],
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
    shortDescription: "Multimodal AI food intelligence app combining GroundingDINO, SigLIP-2, and ResNet-18 for freshness and shelf-life prediction.",
    description: "A full-stack AI platform integrating a hybrid computer vision pipeline for food detection and freshness classification, alongside machine-learning-based shelf-life prediction.",
    problem: "Household and retail kitchens often discard edible groceries due to uncertainty around visual freshness and remaining shelf life.",
    solution: "Combined GroundingDINO detection, SigLIP-2 understanding, a fine-tuned ResNet-18 freshness classifier, ML shelf-life regression, and a Qwen assistant via Groq API.",
    result: "Achieves 93.68% test accuracy (93.70% macro F1, 0.0196 calibrated ECE) on 14,160 AgriFreshNET images while pairing Eat-First urgency tiers with React 19 and FastAPI.",
    metrics: [
      { label: "Test Accuracy", value: "93.68%" },
      { label: "Macro F1", value: "93.70%" },
      { label: "Calibrated ECE", value: "0.0196" }
    ],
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
    caseStudyUrl: "/case-study/foodfresh-ai",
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
    shortDescription: "Eco-analytics sustainability platform calculating personal carbon footprints with Gemini AI coaching and reduction challenges.",
    description: "A modern, eco-friendly sustainability platform that calculates personal carbon footprints with transparent math equations, visualizes emission analytics, delivers Gemini AI coaching, and gamifies carbon reduction challenges.",
    problem: "Generic carbon calculators hide their formulas and offer little actionable guidance for changing everyday transport, power, or diet habits.",
    solution: "Built a MERN sustainability platform with transparent emission equations, Recharts analytics, gamified daily challenges, and a Gemini AI eco-coach.",
    result: "Deployed live on Vercel with interactive What-If emission scenarios, streak-based eco-challenges, and personalized reduction targets.",
    metrics: [
      { label: "Deployment", value: "Live on Vercel" },
      { label: "Active Users", value: "TODO: add real metric" },
      { label: "Challenges Logged", value: "TODO: add real metric" }
    ],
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
    shortDescription: "Autonomous academic research and study agent distilling papers and syllabi into guided study plans and interactive Q&A.",
    description: "An intelligent autonomous study assistant and academic research agent designed to help students analyze course materials, generate structured study guides, summarize complex papers, and master key concepts through interactive Q&A.",
    problem: "Students spend excessive time breaking down dense academic papers and lengthy syllabi before they can begin active revision.",
    solution: "Created an autonomous study agent using FastAPI, LLMs, and vector search to ingest course materials and generate summaries, flashcards, and Q&A guidance.",
    result: "Streamlines exam preparation and paper comprehension through structured study plans and step-by-step conceptual tutoring.",
    metrics: [
      { label: "Study Time Saved", value: "TODO: add real metric" },
      { label: "Papers Summarized", value: "TODO: add real metric" },
      { label: "User Satisfaction", value: "TODO: add real metric" }
    ],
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
  }
];
