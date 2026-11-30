/**
 * Projects Data Model - "Completed Quests"
 * Preserves all verified project information from the repository.
 */

export const projects = [
  {
    id: "aeroslot-scheduler",
    questNumber: "QUEST 01",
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
    themeColor: "yellow", // matches palette #FFE49B
    accentHex: "#FFE49B",
    icon: "plane",
    badgeLabel: "Featured Quest"
  },
  {
    id: "image-captioning-system",
    questNumber: "QUEST 02",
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
    themeColor: "lavender", // matches palette #DCCBFF
    accentHex: "#DCCBFF",
    icon: "image",
    badgeLabel: "Assistive Tech"
  },
  {
    id: "snapbudget-ocr",
    questNumber: "QUEST 03",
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
    themeColor: "mint", // matches palette #BCE8D5
    accentHex: "#BCE8D5",
    icon: "receipt",
    badgeLabel: "Hackathon Quest"
  },
  {
    id: "symptoguard-ai",
    questNumber: "QUEST 04",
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
    category: "AI & Healthcare",
    themeColor: "pink", // matches palette #F7B8CC
    accentHex: "#F7B8CC",
    icon: "stethoscope",
    badgeLabel: "Healthcare AI"
  },
  {
    id: "novaexpense",
    questNumber: "QUEST 05",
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
    themeColor: "lavender", // matches palette #DCCBFF
    accentHex: "#DCCBFF",
    icon: "credit-card",
    badgeLabel: "FinTech UI"
  }
];
