/**
 * Skills Data Model - "My Tech Universe"
 * Organized strictly by verified skills and categorized cleanly.
 */

export const skillCategories = [
  {
    id: "programming",
    title: "Programming",
    tagline: "Core computational languages & algorithms",
    accent: "yellow",
    accentHex: "#FFE49B",
    icon: "code",
    skills: [
      { name: "Python", level: "Primary Language", note: "AI, ML, Data & Scripting", icon: "python" },
      { name: "C++", level: "Core Foundations", note: "Data Structures & Performance", icon: "cplusplus" },
      { name: "Java", level: "Object-Oriented", note: "OOP, System Architecture", icon: "java" },
      { name: "JavaScript", level: "Modern ES6+", note: "Frontend Logic & Interactivity", icon: "javascript" },
      { name: "TypeScript", level: "Type-Safe Web", note: "Scalable Application State", icon: "typescript" },
    ]
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    tagline: "Intelligent systems & neural architectures",
    accent: "pink",
    accentHex: "#F7B8CC",
    icon: "brain",
    skills: [
      { name: "Machine Learning", level: "Algorithms & Modeling", note: "Supervised & Unsupervised Learning", icon: "brain" },
      { name: "Deep Learning", level: "Neural Networks", note: "CNNs, Pattern Extraction", icon: "network" },
      { name: "Natural Language Processing", level: "NLP & Text AI", note: "Text Processing, Sentiment & Triage", icon: "message" },
      { name: "Computer Vision", level: "Vision AI", note: "Image Processing, Captioning & OCR", icon: "eye" },
      { name: "TensorFlow", level: "Deep Learning Framework", note: "Model Training & Pipeline", icon: "tensorflow" },
      { name: "Scikit-learn", level: "ML Toolkit", note: "Regression, Clustering & Evaluation", icon: "scikitlearn" },
      { name: "OpenCV", level: "Vision Library", note: "Frame Manipulation & Detection", icon: "opencv" },
    ]
  },
  {
    id: "web-dev",
    title: "Web Development",
    tagline: "Responsive, engaging user interfaces",
    accent: "mint",
    accentHex: "#BCE8D5",
    icon: "layout",
    skills: [
      { name: "React", level: "Frontend Framework", note: "Hooks, Router, Component Systems", icon: "react" },
      { name: "Tailwind CSS", level: "Utility Styling", note: "Modern Responsive Layouts", icon: "tailwind" },
      { name: "HTML5 & Modern CSS", level: "Semantic Markup", note: "Accessible Standards & Animation", icon: "html" },
      { name: "Node.js", level: "Runtime Environment", note: "Backend APIs & Tooling", icon: "nodejs" },
    ]
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    tagline: "Developer workflow, databases & deployment",
    accent: "lavender",
    accentHex: "#DCCBFF",
    icon: "wrench",
    skills: [
      { name: "Git & GitHub", level: "Version Control", note: "Collaboration & Repository Management", icon: "git" },
      { name: "VS Code", level: "Primary IDE", note: "Development Environment & Debugging", icon: "vscode" },
      { name: "Jupyter Notebook", level: "Data Exploration", note: "Interactive Prototyping & Analysis", icon: "jupyter" },
      { name: "Power BI", level: "Business Intelligence", note: "Data Visualization & Dashboards", icon: "powerbi" },
      { name: "MongoDB", level: "NoSQL Database", note: "Document Storage & Querying", icon: "mongodb" },
      { name: "MySQL", level: "Relational Database", note: "Relational Schemas & SQL Queries", icon: "mysql" },
    ]
  }
];
