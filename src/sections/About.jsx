import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BookOpen, CheckCircle2, Briefcase, GraduationCap, Calendar } from 'lucide-react';
import { containerVariants, itemVariants, headingVariants, VIEWPORT_CONFIG } from '../utils/motionVariants';

export default function About() {
  const educationList = [
    {
      degree: "B.Tech in Artificial Intelligence & Data Science",
      institution: "BRACT's Vishwakarma Institute of Technology, Pune",
      period: "2025 – 2028",
      score: "CGPA: 9.12",
      badgeColor: "bg-yellow"
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Vidya Pratishthan Polytechnic, Indapur",
      period: "2022 – 2025",
      score: "Percentage: 92.29%",
      badgeColor: "bg-mint"
    }
  ];

  const workExperiences = [
    {
      role: "AI Intern",
      organization: "Codec Technologies",
      period: "July 2026 – Present",
      description: "Developing AI-powered applications using Python, Generative AI, and Large Language Models. Building and integrating REST APIs, AI workflows, and backend services while collaborating in an agile development environment.",
      technologies: ["Python", "FastAPI", "Generative AI", "LLMs", "REST APIs", "Git"],
      badgeColor: "bg-yellow",
      accentBorder: "border-yellow"
    },
    {
      role: "Data Analytics Intern",
      organization: "Excellent Software Services",
      period: "June 2024 – July 2024",
      description: "Performed data preprocessing and Exploratory Data Analysis on a dataset containing more than 4,500 sales records using Python, Pandas, and NumPy. Developed an interactive Power BI dashboard to visualize KPIs, sales performance, and business insights.",
      technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter", "Power BI"],
      badgeColor: "bg-mint",
      accentBorder: "border-mint"
    }
  ];

  return (
    <section id="about" data-bg="#FFF0F5" className="relative py-20 px-6 max-w-6xl mx-auto overflow-hidden">
      
      {/* Section Header */}
      <motion.div
        variants={headingVariants}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-plum/30 bg-yellow text-xs font-mono font-bold text-plum mb-3 shadow-playful-sm">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Chapter 01 // The Story</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-plum uppercase tracking-tight">
          MY DEVELOPER STORY
        </h2>
        <p className="mt-2 text-sm sm:text-base text-plum/70 font-mono max-w-md mx-auto">
          "Building intelligent, full-stack solutions combining ML, GenAI, and robust software engineering."
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        
        {/* Left Column: Notebook Page Card (Bio & Education) */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-7 bg-white border-2 border-plum rounded-3xl p-6 sm:p-9 shadow-playful-lg relative"
        >
          
          {/* Notebook Binder Holes (Visual Accent) */}
          <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-none opacity-40">
            {[...Array(6)].map((_, i) => (
              <span key={i} className="w-3 h-3 rounded-full border border-plum bg-cream"></span>
            ))}
          </div>

          {/* Notebook Tape Decor */}
          <div className="w-28 h-6 bg-yellow/80 border border-plum/30 rounded-sm mx-auto mb-6 transform -rotate-1 shadow-sm"></div>

          <div className="space-y-4 text-sm sm:text-base text-plum/90 leading-relaxed font-sans pt-2">
            <p className="first-letter:text-4xl first-letter:font-black first-letter:text-pink-dark first-letter:float-left first-letter:mr-2">
              Hello! I'm <strong>Anushka Pise</strong>, an Artificial Intelligence and Data Science undergraduate at <strong>BRACT's Vishwakarma Institute of Technology, Pune</strong>. I enjoy building intelligent, full-stack applications that combine machine learning, generative AI, retrieval-augmented generation (RAG), and modern software engineering.
            </p>
            <p>
              My development experience spans end-to-end AI applications: from recruitment ranking intelligence with Sentence Transformers and FAISS in <strong>IntelliHire</strong>, to grounded document retrieval in <strong>TEXTA</strong> (earning Best Presentation recognition at the ICSMRK Conference), and multimodal food freshness classification in <strong>FoodFresh AI</strong>.
            </p>
            <p>
              Through internships at <strong>Codec Technologies</strong> (AI Intern) and <strong>Excellent Software Services</strong> (Data Analytics Intern), I've honed the ability to architect fast FastAPI backends, build responsive React interfaces, design robust database schemas, and deploy scalable AI workflows.
            </p>
          </div>

          {/* Core Philosophy Callout */}
          <div className="mt-6 p-4 rounded-2xl border-2 border-dashed border-plum/30 bg-cream flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-pink-dark shrink-0 mt-0.5" />
            <div>
              <span className="font-mono text-xs font-bold uppercase text-plum block">Core Engineering Philosophy:</span>
              <p className="text-xs sm:text-sm text-plum/80 font-hand text-base sm:text-lg leading-snug">
                Turning complex deep learning models and RAG architectures into fast, accessible, and explainable tools that solve real problems.
              </p>
            </div>
          </div>

          {/* Education Subsection */}
          <div className="mt-8 pt-6 border-t-2 border-dashed border-plum/20">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-4 h-4 text-plum" />
              <h3 className="font-extrabold text-base text-plum uppercase tracking-wider font-mono">
                Academic Background
              </h3>
            </div>

            <div className="space-y-3.5">
              {educationList.map((edu) => (
                <div 
                  key={edu.degree}
                  className="p-4 rounded-2xl border-2 border-plum bg-cream/50 shadow-playful-sm hover:shadow-playful transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border border-plum ${edu.badgeColor} text-plum`}>
                      {edu.score}
                    </span>
                    <span className="text-xs font-mono font-bold text-plum/60 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {edu.period}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-plum">
                    {edu.degree}
                  </h4>
                  <p className="text-xs text-plum/70 font-medium mt-0.5">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </motion.div>

        {/* Right Column: Work Experience & Verified Developer Card */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Verified Developer Card */}
          <motion.div
            variants={itemVariants}
            className="bg-cream border-2 border-plum rounded-3xl p-5 shadow-playful flex items-center gap-4"
          >
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-plum overflow-hidden shrink-0 shadow-playful-sm bg-slate-100">
              <img
                src="/profile.png"
                alt="Anushka Pise - Verified Developer Photo"
                width={80}
                height={80}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 rounded-tl-md border-t border-l border-plum"></div>
            </div>
            <div>
              <div className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-white border border-plum text-plum mb-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                <span>Verified AI Developer</span>
              </div>
              <h3 className="font-bold text-base text-plum leading-snug">Anushka Pise</h3>
              <p className="text-xs text-plum/70 font-mono">B.Tech in AI & Data Science • VIT Pune</p>
            </div>
          </motion.div>

          {/* Work Experience Subsection */}
          <motion.div
            variants={itemVariants}
            className="bg-white border-2 border-plum rounded-3xl p-6 shadow-playful"
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-dashed border-plum/20">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-plum" />
                <h3 className="font-extrabold text-base text-plum uppercase tracking-wider font-mono">
                  Work Experience
                </h3>
              </div>
              <span className="text-[11px] font-mono font-bold px-2 py-0.5 bg-yellow rounded-full border border-plum text-plum">
                2 Internships
              </span>
            </div>

            <div className="space-y-4">
              {workExperiences.map((exp) => (
                <div 
                  key={exp.role + exp.organization}
                  className="p-4 rounded-2xl border-2 border-plum/25 bg-cream/40 hover:bg-white hover:border-plum hover:shadow-playful-sm transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-plum ${exp.badgeColor} text-plum`}>
                      {exp.role}
                    </span>
                    <span className="text-[11px] font-mono text-plum/60 font-bold">
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-plum mb-1">
                    {exp.organization}
                  </h4>

                  <p className="text-xs text-plum/80 leading-relaxed mb-3">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {exp.technologies.map((tech) => (
                      <span 
                        key={tech}
                        className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-white border border-plum/20 text-plum/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </motion.div>
    </section>
  );
}
