import React from 'react';
import { Award, ExternalLink, Calendar } from 'lucide-react';

export default function AchievementCard({ achievement }) {
  const {
    badgeCode,
    badgeName,
    title,
    organization,
    year,
    type,
    description,
    credentialUrl,
    themeColor
  } = achievement;

  const badgeThemeClasses = {
    yellow: "bg-yellow border-plum text-plum",
    mint: "bg-mint border-plum text-plum",
    lavender: "bg-lavender border-plum text-plum",
    pink: "bg-pink border-plum text-plum",
  };

  return (
    <div className="group relative flex flex-col h-full bg-white border-2 border-plum rounded-3xl p-6 shadow-playful hover:shadow-playful-lg hover:-translate-y-1.5 transition-all duration-300">
      
      {/* Top Badge Stamp */}
      <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b-2 border-dashed border-plum/20">
        <span className={`font-mono text-xs font-black px-2.5 py-1 rounded-md border ${badgeThemeClasses[themeColor]} shadow-playful-sm flex items-center gap-1.5`}>
          <Award className="w-3.5 h-3.5" />
          <span>{badgeCode}</span>
          <span className="opacity-70 font-normal">| {badgeName}</span>
        </span>

        <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-plum/70 px-2 py-0.5 rounded-full bg-cream border border-plum/20">
          <Calendar className="w-3 h-3" />
          {year}
        </span>
      </div>

      {/* Title & Organization */}
      <div className="mb-3">
        <span className="text-[11px] font-mono font-bold text-plum/60 uppercase tracking-wider block mb-1">
          {type}
        </span>
        <h3 className="font-extrabold text-lg text-plum group-hover:text-plum-light transition-colors leading-snug">
          {title}
        </h3>
        <p className="text-xs font-bold text-pink-dark mt-1">
          {organization}
        </p>
      </div>

      {/* Description */}
      <p className="text-xs sm:text-sm text-plum/80 leading-relaxed mb-6 flex-grow">
        {description}
      </p>

      {/* Credential Action */}
      <div className="mt-auto pt-3 border-t border-plum/10">
        {credentialUrl ? (
          <a
            href={credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 text-xs font-bold py-2.5 px-4 rounded-xl border-2 border-plum bg-cream hover:bg-yellow text-plum shadow-playful-sm hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] transition-all"
          >
            <span>View Verified Credential</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="text-xs font-mono text-plum/50 text-center block py-2">
            Verified Milestone
          </span>
        )}
      </div>

    </div>
  );
}
