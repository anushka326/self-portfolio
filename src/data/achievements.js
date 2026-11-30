/**
 * Achievements Data Model - "Unlocked Badges"
 * Sourced strictly from verified credentials, IEEE research publications,
 * conference recognitions, and hackathon milestones.
 */

export const achievements = [
  {
    id: "ieee-publication",
    badgeCode: "RESEARCH",
    badgeName: "IEEE Publication",
    title: "Research Publication — Machine Learning",
    organization: "IEEE",
    year: "Published",
    type: "IEEE Research Publication",
    description: "Co-authored a peer-reviewed Machine Learning research paper published in IEEE Explore, contributing to predictive modeling and computational analysis.",
    credentialUrl: "https://ieeexplore.ieee.org/document/11600017",
    actionLabel: "Read IEEE Publication",
    themeColor: "mint",
    accentHex: "#BCE8D5",
    icon: "file-text"
  },
  {
    id: "icsmrk-conference",
    badgeCode: "HONOR",
    badgeName: "Best Presentation",
    title: "Best Presentation Recognition",
    organization: "ICSMRK Conference",
    year: "Conference",
    type: "Conference Recognition",
    description: "Orally presented the TEXTA document retrieval (RAG) research paper at the ICSMRK Conference, earning official Best Presentation recognition from the panel.",
    credentialUrl: null,
    actionLabel: "Orally Presented • Best Presentation",
    themeColor: "yellow",
    accentHex: "#FFE49B",
    icon: "trophy"
  },
  {
    id: "ibm-fullstack",
    badgeCode: "CERTIFICATE",
    badgeName: "Full-Stack Developer",
    title: "IBM Full Stack Software Developer Professional Certificate",
    organization: "IBM / Coursera",
    year: "Certified",
    type: "Professional Certification",
    description: "Completed the rigorous IBM multi-course professional program covering full-stack software development principles, cloud-native architectures, containerization, and backend microservices.",
    credentialUrl: "https://drive.google.com/file/d/1n0q83tjVVMvsdpMIwfSStMl2wMjE0fTZ/view?usp=drive_link",
    actionLabel: "View IBM Credential",
    themeColor: "lavender",
    accentHex: "#DCCBFF",
    icon: "award"
  },
  {
    id: "agentic-ai",
    badgeCode: "WORKSHOP",
    badgeName: "Agentic AI Workshop",
    title: "ProgressionSchool Certified Agentic AI Workshop",
    organization: "ProgressionSchool",
    year: "2025",
    type: "Workshop Certification",
    description: "Hands-on certification in Agentic AI systems, focusing on intelligent agent loops, tool use, prompt chaining, and autonomous task execution.",
    credentialUrl: "https://www.progressionschool.com/",
    actionLabel: "View Credential",
    themeColor: "yellow",
    accentHex: "#FFE49B",
    icon: "award"
  },
  {
    id: "deloitte-analytics",
    badgeCode: "SIMULATION",
    badgeName: "Enterprise Analytics",
    title: "Data Analytics Job Simulation",
    organization: "Deloitte Australia / Forage",
    year: "2025",
    type: "Industry Simulation",
    description: "Completed real-world enterprise data analytics modules: data wrangling, quality optimization, exploratory statistical analysis, and executive dashboard communication.",
    credentialUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_68b02ad9670d86f84c863690_1757013799155_completion_certificate.pdf",
    actionLabel: "View Forage Certificate",
    themeColor: "mint",
    accentHex: "#BCE8D5",
    icon: "chart"
  },
  {
    id: "azure-devops",
    badgeCode: "DEVOPS",
    badgeName: "DevOps & CI/CD",
    title: "Learn Azure DevOps CI/CD Pipelines",
    organization: "Udemy",
    year: "2026",
    type: "Technical Course",
    description: "Comprehensive credential covering continuous integration, automated test runners, deployment gates, release management, and cloud pipeline architecture.",
    credentialUrl: "https://www.udemy.com/certificate/UC-c1a3ae3e-a4df-4429-bbe9-93adaa497b27/",
    actionLabel: "View Udemy Certificate",
    themeColor: "lavender",
    accentHex: "#DCCBFF",
    icon: "shield-check"
  },
  {
    id: "hackarena",
    badgeCode: "HACKATHON",
    badgeName: "Hackathon Builder",
    title: "HackArena 2026 Hackathon Contender",
    organization: "HackArena / CodeCrew Team",
    year: "2026",
    type: "Hackathon Milestone",
    description: "Built and submitted SnapBudget OCR in an intensive hackathon sprint, transforming paper receipts into categorized personal financial intelligence.",
    credentialUrl: "https://github.com/PratikshaDharne/hackarena26-CodeCrew",
    actionLabel: "View Hackathon Repo",
    themeColor: "pink",
    accentHex: "#F7B8CC",
    icon: "trophy"
  }
];
