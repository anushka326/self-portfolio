import React from 'react';
import confetti from 'canvas-confetti';
import { ExternalLink, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import { GithubIcon } from './DoodleIcons';

export default function ProjectCard({ project }) {
  const {
    questNumber,
    title,
    tagline,
    description,
    problemSolved,
    technologies,
    features,
    github,
    demo,
    status,
    category,
    themeColor,
    badgeLabel
  } = project;

  // Map theme color to tailwind classes
  const themeBgMap = {
    yellow: "bg-yellow-light border-plum",
    lavender: "bg-lavender-light border-plum",
    mint: "bg-mint-light border-plum",
    pink: "bg-pink-light border-plum",
  };

  const badgeBgMap = {
    yellow: "bg-yellow text-plum",
    lavender: "bg-lavender text-plum",
    mint: "bg-mint text-plum",
    pink: "bg-pink text-plum",
  };

  const isOngoing = status === 'Ongoing';

  const handleConfetti = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 35,
      spread: 60,
      origin: { x, y },
      colors: ['#FFE49B', '#DCCBFF', '#F7B8CC', '#BCE8D5', '#30243D'],
      disableForReducedMotion: true
    });
  };

  return (
    <div className="group relative flex flex-col h-full bg-white border-2 border-plum rounded-3xl p-6 sm:p-7 shadow-playful hover:shadow-playful-lg hover:-translate-y-1.5 transition-all duration-300">
      
      {/* Top Quest Meta Header */}
      <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b-2 border-dashed border-plum/20">
        <div className="flex items-center gap-2">
          <span 
            onClick={handleConfetti}
            title="Click for quest celebration!"
            className={`font-mono text-xs font-black px-2.5 py-1 rounded-md border border-plum ${badgeBgMap[themeColor] || "bg-yellow"} cursor-pointer hover:scale-105 active:scale-95 transition-transform flex items-center gap-1`}
          >
            <Sparkles className="w-3 h-3" />
            {questNumber}
          </span>
          <span className="text-[11px] font-bold font-mono text-plum/70 uppercase">
            {badgeLabel || category}
          </span>
        </div>

        {/* Status indicator */}
        <span className={`inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
          isOngoing
            ? 'bg-amber-100 text-amber-900 border border-amber-300'
            : 'bg-emerald-50 text-emerald-800 border border-emerald-300'
        }`}>
          {isOngoing ? (
            <>
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              <span>Ongoing</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>{status}</span>
            </>
          )}
        </span>
      </div>

      {/* Title & Tagline */}
      <div className="mb-4">
        <h3 className="text-xl sm:text-2xl font-extrabold text-plum mb-1 group-hover:text-plum-light transition-colors">
          {title}
        </h3>
        <p className="text-xs sm:text-sm font-semibold text-plum/70">
          {tagline}
        </p>
      </div>

      {/* Description */}
      <p className="text-sm text-plum/85 leading-relaxed mb-4">
        {description}
      </p>

      {/* Problem Solved Callout Box (Notebook Style) */}
      <div className={`p-3.5 rounded-2xl border-2 border-dashed ${themeBgMap[themeColor] || "bg-cream border-plum/30"} mb-5`}>
        <div className="flex items-start gap-2">
          <span className="text-sm font-bold text-plum/70 font-mono uppercase tracking-wider shrink-0">
            🎯 Quest Objective:
          </span>
        </div>
        <p className="text-xs sm:text-sm text-plum/90 mt-1 leading-snug font-medium">
          {problemSolved}
        </p>
      </div>

      {/* Key Features Accordion / List */}
      <div className="mb-5 flex-grow">
        <span className="text-xs font-mono font-bold uppercase text-plum/60 tracking-wider block mb-2">
          Key Features:
        </span>
        <ul className="space-y-1.5 text-xs text-plum/80">
          {features.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-pink-dark font-bold">✦</span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies Badges */}
      <div className="flex flex-wrap gap-1.5 mb-6 pt-3 border-t border-plum/10">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg bg-cream border border-plum/20 text-plum group-hover:border-plum/40 transition-colors"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Action Buttons (GitHub / Demo) */}
      <div className="flex items-center gap-3 mt-auto pt-2">
        {github ? (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 text-xs font-bold py-2.5 px-4 rounded-xl border-2 border-plum bg-white text-plum shadow-playful-sm hover:bg-cream hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] transition-all"
          >
            <GithubIcon className="w-4 h-4" color="#30243D" />
            <span>GitHub Code</span>
          </a>
        ) : (
          <div 
            title={isOngoing ? "Project actively under development" : "Repository link being published soon"}
            className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 px-4 rounded-xl border-2 border-dashed border-plum/30 bg-cream/70 text-plum/60 cursor-not-allowed"
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{isOngoing ? "Ongoing R&D" : "GitHub Soon"}</span>
          </div>
        )}

        {demo ? (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 px-4 rounded-xl border-2 border-plum bg-pink hover:bg-pink-dark text-plum shadow-playful-sm hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Live Demo</span>
          </a>
        ) : (
          <div 
            title={isOngoing ? "Demo planned following milestone release" : "Demo instance undergoing deployment"}
            className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 px-4 rounded-xl border-2 border-dashed border-plum/30 bg-cream/70 text-plum/60 cursor-not-allowed"
          >
            <span>{isOngoing ? "Demo in Progress" : "Demo Soon"}</span>
          </div>
        )}
      </div>

    </div>
  );
}
