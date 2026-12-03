/**
 * Achievements Data Model - "Unlocked Badges"
 * Sourced strictly from verified credentials, IEEE research publications,
 * and conference recognitions.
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
  }
];
