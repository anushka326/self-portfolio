import React from 'react';
import { Sparkles, BookOpen, CheckCircle2 } from 'lucide-react';

export default function About() {
  const storyPoints = [
    {
      title: "Academic Background",
      desc: "Undergraduate student in Artificial Intelligence & Data Science, driven by a deep curiosity for how computational models can understand data and solve human problems.",
      tag: "AI & Data Science",
      color: "bg-yellow"
    },
    {
      title: "Real-World Impact",
      desc: "Built assistive tools like the Image Captioning System for visually impaired users, SnapBudget OCR for automated expense capture, and SymptoGuard AI for early healthcare triage.",
      tag: "Applied AI",
      color: "bg-mint"
    },
    {
      title: "Software Craftsmanship",
      desc: "Comfortable spanning algorithm design in C++ and Python through to polished, responsive frontend user interfaces using React and modern CSS systems.",
      tag: "Full-Stack & Systems",
      color: "bg-lavender"
    },
    {
      title: "Continuous Exploration",
      desc: "Active hackathon competitor (HackArena 2026), continuous learner certified in Agentic AI and DevOps pipelines, and dedicated open-source contributor.",
      tag: "Growth Mindset",
      color: "bg-pink"
    }
  ];

  return (
    <section id="about" className="relative py-20 px-6 max-w-6xl mx-auto overflow-hidden">
      
      {/* Section Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-plum/30 bg-yellow text-xs font-mono font-bold text-plum mb-3 shadow-playful-sm">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Chapter 01 // The Story</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-plum uppercase tracking-tight">
          MY DEVELOPER STORY
        </h2>
        <p className="mt-2 text-sm sm:text-base text-plum/70 font-mono max-w-md mx-auto">
          "Every bug fixed is a lesson learned; every project is an idea brought to life."
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Notebook Page Card */}
        <div className="lg:col-span-7 bg-white border-2 border-plum rounded-3xl p-6 sm:p-9 shadow-playful-lg relative">
          
          {/* Notebook Spiral / Binder Holes (Visual Touch) */}
          <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-none opacity-40">
            {[...Array(6)].map((_, i) => (
              <span key={i} className="w-3 h-3 rounded-full border border-plum bg-cream"></span>
            ))}
          </div>

          {/* Notebook Tape Decor */}
          <div className="w-28 h-6 bg-yellow/80 border border-plum/30 rounded-sm mx-auto mb-6 transform -rotate-1 shadow-sm"></div>

          <div className="space-y-4 text-sm sm:text-base text-plum/90 leading-relaxed font-sans pt-2">
            <p className="first-letter:text-4xl first-letter:font-black first-letter:text-pink-dark first-letter:float-left first-letter:mr-2">
              Hello! I'm <strong>Anushka Pise</strong>, an Artificial Intelligence & Data Science student with a passionate drive for engineering practical, impactful software solutions.
            </p>
            <p>
              I believe artificial intelligence reaches its true potential when it is placed directly into the hands of real people to solve genuine challenges. That philosophy drove me to build an <strong>Image Captioning System</strong> providing real-time audio scene descriptions for visually impaired users, <strong>SnapBudget</strong> to streamline personal finance via OCR, and <strong>SymptoGuard AI</strong> for intelligent healthcare symptom assistance.
            </p>
            <p>
              My technical toolkit blends strong programming foundations in <strong>Python, C++, Java, and JavaScript</strong> with specialized expertise in <strong>Machine Learning, Computer Vision, and modern React web architecture</strong>.
            </p>
          </div>

          {/* Hand-drawn style note callout */}
          <div className="mt-6 p-4 rounded-2xl border-2 border-dashed border-plum/30 bg-cream flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-pink-dark shrink-0 mt-0.5" />
            <div>
              <span className="font-mono text-xs font-bold uppercase text-plum block">Core Philosophy:</span>
              <p className="text-xs sm:text-sm text-plum/80 font-hand text-base sm:text-lg leading-snug">
                Turning complex AI models into friendly, accessible tools that make everyday tasks simpler and more empowering.
              </p>
            </div>
          </div>

        </div>

        {/* Right Column: Key Pillars & Verified Developer Badge */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          
          {/* Verified Developer Card with real photo & credentials */}
          <div className="bg-cream border-2 border-plum rounded-3xl p-5 shadow-playful flex items-center gap-4">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-plum overflow-hidden shrink-0 shadow-playful-sm bg-slate-100">
              <img
                src="/profile.png"
                alt="Anushka Pise - Verified Developer Photo"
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
              <p className="text-xs text-plum/70 font-mono">B.Tech in AI & Data Science</p>
            </div>
          </div>

          {/* 4 Story Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {storyPoints.map((point) => (
              <div 
                key={point.title}
                className="bg-white border-2 border-plum rounded-2xl p-4 shadow-playful-sm hover:shadow-playful hover:-translate-y-0.5 transition-all"
              >
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-plum ${point.color} text-plum inline-block mb-2`}>
                  {point.tag}
                </span>
                <h4 className="font-bold text-sm text-plum mb-1">
                  {point.title}
                </h4>
                <p className="text-xs text-plum/75 leading-relaxed">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
