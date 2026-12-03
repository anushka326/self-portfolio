import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, CheckCircle2, Sparkles, AlertCircle, RotateCw, BookOpen } from 'lucide-react';
import { GithubIcon } from './DoodleIcons';
import triggerConfetti from '../utils/confettiBurst';

export default function ProjectCard({ project }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const {
    questNumber,
    title,
    tagline,
    shortDescription,
    description,
    problem,
    solution,
    result,
    metrics,
    problemSolved,
    technologies,
    github,
    demo,
    caseStudyUrl,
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
  const frontTechnologies = technologies.slice(0, 4);
  const visibleMetrics = (metrics || []).filter(
    (metric) => metric?.value && !String(metric.value).trim().toUpperCase().startsWith('TODO')
  );

  const handleConfetti = (e) => {
    e.stopPropagation();
    triggerConfetti(e.currentTarget);
  };

  return (
    <div
      data-cursor-hover="true"
      className="group relative w-full h-[430px] [perspective:1200px] cursor-pointer md:cursor-default"
      onClick={() => setIsFlipped((prev) => !prev)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        } md:group-hover:[transform:rotateY(180deg)]`}
      >
        {/* ================= FRONT FACE ================= */}
        <div
          className={`absolute inset-0 w-full h-full [backface-visibility:hidden] flex flex-col bg-white border-2 border-plum rounded-3xl p-6 sm:p-7 shadow-playful transition-shadow duration-300 group-hover:shadow-playful-lg ${
            isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
          } md:group-hover:pointer-events-none`}
        >
          {/* Top Quest Meta Header */}
          <div className="flex items-center justify-between gap-2 mb-5 pb-3 border-b-2 border-dashed border-plum/20">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleConfetti}
                title="Click for quest celebration!"
                className={`font-mono text-xs font-black px-2.5 py-1 rounded-md border border-plum ${badgeBgMap[themeColor] || "bg-yellow"} cursor-pointer hover:scale-105 active:scale-95 transition-transform flex items-center gap-1`}
              >
                <Sparkles className="w-3 h-3" />
                {questNumber}
              </button>
              <span className="text-[11px] font-bold font-mono text-plum/70 uppercase truncate max-w-[130px]">
                {badgeLabel || category}
              </span>
            </div>

            {/* Status indicator */}
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                isOngoing
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-emerald-50 text-emerald-800 border border-emerald-300'
              }`}
            >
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
            <h3 className="text-xl sm:text-2xl font-extrabold text-plum mb-1.5 leading-snug">
              {title}
            </h3>
            <p className="text-xs font-semibold text-plum/65">
              {tagline}
            </p>
          </div>

          {/* Short 1-2 Line Description */}
          <div className={`p-3.5 rounded-2xl border-2 border-dashed ${themeBgMap[themeColor] || "bg-cream border-plum/30"} mb-5`}>
            <p className="text-xs sm:text-sm text-plum/90 leading-relaxed line-clamp-2 font-medium">
              {shortDescription || description}
            </p>
          </div>

          {/* At Most 4 Tech Stack Chips */}
          <div className="flex flex-wrap gap-1.5 mt-auto mb-4 pt-3 border-t border-plum/10">
            {frontTechnologies.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg bg-cream border border-plum/20 text-plum"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Hover / Tap to Flip Hint */}
          <div className="flex items-center justify-between pt-2 border-t border-dashed border-plum/15 text-[11px] font-mono font-bold text-plum/60">
            <span className="inline-flex items-center gap-1.5">
              <RotateCw className="w-3.5 h-3.5 text-pink-dark" />
              <span className="hidden md:inline">Hover to flip</span>
              <span className="md:hidden">Tap to flip</span>
            </span>
            <span className="text-plum/45">Details & Links ↗</span>
          </div>
        </div>

        {/* ================= BACK FACE ================= */}
        <div
          className={`absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col bg-white border-2 border-plum rounded-3xl p-5 sm:p-6 shadow-playful-lg overflow-y-auto ${
            isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
          } md:group-hover:pointer-events-auto`}
        >
          {/* Back Header */}
          <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b-2 border-dashed border-plum/20 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={handleConfetti}
                title="Click for quest celebration!"
                className={`font-mono text-[11px] font-black px-2 py-0.5 rounded-md border border-plum ${badgeBgMap[themeColor] || "bg-yellow"} cursor-pointer hover:scale-105 active:scale-95 transition-transform inline-flex items-center gap-1 shrink-0`}
              >
                <Sparkles className="w-3 h-3" />
                {questNumber}
              </button>
              <h3 className="text-sm sm:text-base font-extrabold text-plum truncate">
                {title}
              </h3>
            </div>

            <span className="md:hidden text-[10px] font-mono font-bold text-plum/55 shrink-0">
              Tap to return
            </span>
          </div>

          {/* Problem / Solution / Result Labeled Blocks */}
          <div className="space-y-2 mb-3">
            <div className="p-2.5 rounded-xl border border-plum/20 bg-pink-light/60">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-plum/70 block mb-0.5">
                Problem
              </span>
              <p className="text-xs text-plum/90 leading-snug">
                {problem || problemSolved}
              </p>
            </div>

            <div className="p-2.5 rounded-xl border border-plum/20 bg-lavender-light/60">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-plum/70 block mb-0.5">
                Solution
              </span>
              <p className="text-xs text-plum/90 leading-snug">
                {solution || description}
              </p>
            </div>

            <div className="p-2.5 rounded-xl border border-plum/20 bg-mint-light/70">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-plum/70 block mb-0.5">
                Result
              </span>
              <p className="text-xs text-plum/90 leading-snug">
                {result}
              </p>
            </div>
          </div>

          {/* Metrics Stat Chips (hiding TODO placeholders) */}
          {visibleMetrics.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {visibleMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-yellow-light border border-plum/30 text-[10px] font-mono text-plum"
                >
                  <span className="text-plum/70 font-semibold">{metric.label}:</span>
                  <span className="font-black">{metric.value}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack */}
          <div className="mb-4 pt-2.5 border-t border-plum/10">
            <span className="text-[11px] font-mono font-bold uppercase text-plum/60 tracking-wider block mb-1.5">
              Tech Stack:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-lg bg-cream border border-plum/20 text-plum"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons (Live Demo primary when available) */}
          <div className="flex flex-col gap-2 mt-auto pt-2 shrink-0">
            {caseStudyUrl && (
              <Link
                to={caseStudyUrl}
                onClick={(e) => e.stopPropagation()}
                className="w-full inline-flex items-center justify-center gap-2 text-xs font-extrabold py-2.5 px-3 rounded-xl border-2 border-plum bg-mint hover:bg-mint-dark text-plum shadow-playful-sm hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>Read case study</span>
              </Link>
            )}

            <div className="flex items-center gap-2.5">
              {github ? (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`flex-1 inline-flex items-center justify-center gap-2 text-xs font-bold py-2.5 px-3 rounded-xl border-2 border-plum shadow-playful-sm hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] transition-all ${
                    demo ? 'bg-white text-plum hover:bg-cream' : 'bg-yellow text-plum hover:bg-yellow-dark'
                  }`}
                >
                  <GithubIcon className="w-4 h-4" color="#30243D" />
                  <span>GitHub Code</span>
                </a>
              ) : (
                <div
                  title={isOngoing ? "Project actively under development" : "Repository link being published soon"}
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 px-3 rounded-xl border-2 border-dashed border-plum/30 bg-cream/70 text-plum/60 cursor-not-allowed"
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
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-extrabold py-2.5 px-3 rounded-xl border-2 border-plum bg-pink hover:bg-pink-dark text-plum shadow-playful hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              ) : (
                <div
                  title={isOngoing ? "Demo planned following milestone release" : "Demo instance undergoing deployment"}
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 px-3 rounded-xl border-2 border-dashed border-plum/30 bg-cream/70 text-plum/60 cursor-not-allowed"
                >
                  <span>{isOngoing ? "Demo in Progress" : "Demo Soon"}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
