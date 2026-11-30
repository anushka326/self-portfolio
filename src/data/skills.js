/**
 * Skills Data Model - "My Tech Universe"
 * Strictly sourced from Anushka Pise's verified resume.
 * No fabricated percentages; focuses on verified skills, frameworks, and tools.
 */

export const skillCategories = [
  {
    id: "programming",
    title: "Programming Languages",
    tagline: "Core languages for systems, algorithms & AI",
    accent: "yellow",
    accentHex: "#FFE49B",
    skills: [
      { name: "Python", level: "Primary Language", note: "AI, ML, FastAPI, Scripting" },
      { name: "C++", level: "Core Foundations", note: "Algorithms & High-Performance Solvers" },
      { name: "C", level: "Low-Level Foundations", note: "Memory Management & Computer Architecture" },
      { name: "JavaScript", level: "Modern ES6+", note: "Frontend Logic & Interactivity" },
      { name: "SQL", level: "Relational Queries", note: "Complex Queries, Joins & Schemas" },
    ]
  },
  {
    id: "ai-ml",
    title: "AI / ML / LLMs",
    tagline: "Machine learning, neural models & generative AI",
    accent: "pink",
    accentHex: "#F7B8CC",
    skills: [
      { name: "Generative AI & LLMs", level: "Applied GenAI", note: "Prompt Chaining, Tool Use & LLM Apps" },
      { name: "RAG & AI Agents", level: "Retrieval Systems", note: "Vector Embeddings & Context Retrieval" },
      { name: "Semantic Search", level: "Vector Similarity", note: "Chunk Embeddings & Cosine Ranking" },
      { name: "Sentence Transformers", level: "Embedding Models", note: "Dense Text Representation" },
      { name: "FAISS", level: "Vector Database", note: "Fast Similarity Search at Scale" },
      { name: "Machine Learning", level: "Predictive Models", note: "Supervised & Unsupervised Learning" },
      { name: "NLP", level: "Text Understanding", note: "Tokenization, Parsing & Sentiment" },
      { name: "Computer Vision", level: "Visual AI", note: "Detection, Captioning & Freshness State" },
      { name: "PyTorch & TensorFlow", level: "Deep Learning", note: "Neural Training & ResNet Fine-tuning" },
      { name: "OpenCV", level: "Vision Toolkit", note: "Image Preprocessing & OCR Pipeling" },
    ]
  },
  {
    id: "ai-frameworks",
    title: "AI Frameworks & APIs",
    tagline: "High-speed backend orchestration & LLM APIs",
    accent: "mint",
    accentHex: "#BCE8D5",
    skills: [
      { name: "FastAPI", level: "High-Speed Async", note: "RESTful Endpoints & AI Inference APIs" },
      { name: "Flask", level: "Micro-framework", note: "Lightweight ML Prototyping" },
      { name: "LangChain", level: "Agentic Chaining", note: "Retrieval & Agent Workflows" },
      { name: "Gemini API", level: "Multimodal LLMs", note: "Gemini 2.5 Flash Document Reasoning" },
      { name: "Groq API", level: "Ultra-Fast Inference", note: "Qwen Conversational Streaming" },
      { name: "Hugging Face Transformers", level: "Model Hub", note: "Pretrained NLP & Vision Pipelines" },
      { name: "REST APIs", level: "API Engineering", note: "Microservices & Schema Validation" },
    ]
  },
  {
    id: "backend-frontend",
    title: "Backend & Frontend",
    tagline: "Full-stack web applications & responsive dashboards",
    accent: "lavender",
    accentHex: "#DCCBFF",
    skills: [
      { name: "React.js", level: "UI Library", note: "State Management, Hooks & Responsive UI" },
      { name: "Node.js", level: "Runtime Engine", note: "Async Server Services & Tooling" },
      { name: "Express.js", level: "Server Framework", note: "Middleware, Routing & REST APIs" },
      { name: "Tailwind CSS", level: "Design System", note: "Utility Styling & Custom Pastel Palettes" },
      { name: "JWT Authentication", level: "Security Protocol", note: "Token-Based User Sessions & Access" },
    ]
  },
  {
    id: "databases",
    title: "Databases & Storage",
    tagline: "Document, relational & embedded databases",
    accent: "yellow",
    accentHex: "#FFE49B",
    skills: [
      { name: "MongoDB & GridFS", level: "Document Storage", note: "JSON Collections & Binary PDF Chunks" },
      { name: "SQLite", level: "Embedded Database", note: "Lightweight Local Storage & Testing" },
      { name: "MySQL", level: "Relational Database", note: "Normalized Schemas & Transactions" },
    ]
  },
  {
    id: "tools",
    title: "Developer Tools & Cloud",
    tagline: "Version control, IDEs & production deployments",
    accent: "pink",
    accentHex: "#F7B8CC",
    skills: [
      { name: "Git & GitHub", level: "Version Control", note: "Branching, Collaboration & PR Reviews" },
      { name: "VS Code", level: "Primary IDE", note: "Extensions, Debugging & Shell Workflows" },
      { name: "Jupyter Notebook", level: "Data Science", note: "EDA, Model Exploration & Testing" },
      { name: "Render & Vercel", level: "Cloud Hosting", note: "Continuous Deployment for Web & APIs" },
    ]
  },
  {
    id: "core-cs",
    title: "Core Computer Science",
    tagline: "Fundamental engineering principles & systems",
    accent: "mint",
    accentHex: "#BCE8D5",
    skills: [
      { name: "Data Structures & Algorithms", level: "Core Problem Solving", note: "Trees, Graphs, Dynamic Programming" },
      { name: "Object-Oriented Programming (OOP)", level: "Design Patterns", note: "Encapsulation, Polymorphism & Modularity" },
      { name: "DBMS", level: "Database Systems", note: "ACID Properties, Indexing & Normalization" },
      { name: "Operating Systems", level: "System Architecture", note: "Process Lifecycle, Memory & Threading" },
      { name: "Computer Networks", level: "Network Protocols", note: "TCP/IP, HTTP/S, Sockets & Architecture" },
    ]
  }
];
