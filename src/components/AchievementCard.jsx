import React from 'react';
import { Award, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';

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
    actionLabel,
    themeColor
  } = achievement;

  const badgeThemeClasses = {
    yellow: "bg-yellow border-plum text-plum",
    mint: "bg-mint border-plum text-plum",
    lavender: "bg-lavender border-plum text-plum",
    pink: "bg-pink border-plum text-plum",
  };

  return (
    <div className="group relative flex flex-col h-full bg-white border-2 border-plum rounded-3xl p-5 sm:p-6 shadow-playful hover:shadow-playful-lg hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
      
      {/* Top Badge Stamp - Compact & cleanly spaced, guaranteed not to overflow */}
      <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b-2 border-dashed border-plum/20">
        <span className={`font-mono text-[11px] font-black px-2.5 py-1 rounded-md border ${badgeThemeClasses[themeColor] || "bg-yellow border-plum text-plum"} shadow-playful-sm flex items-center gap-1.5 shrink-0`}>
          <Award className="w-3.5 h-3.5" />
          <span>{badgeCode}</span>
        </span>

        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-plum/75 px-2.5 py-1 rounded-full bg-cream border border-plum/25 shrink-0">
          <Calendar className="w-3 h-3 text-plum/60" />
          <span>{year}</span>
        </span>
      </div>

      {/* Type & Subtitle */}
      <div className="mb-3">
        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
          <span className="text-[10px] font-mono font-bold text-plum/60 uppercase tracking-wider">
            {type}
          </span>
          {badgeName && (
            <span className="text-[10px] font-mono font-bold text-pink-dark">
              • {badgeName}
            </span>
          )}
        </div>
        <h3 className="font-extrabold text-base sm:text-lg text-plum group-hover:text-plum-light transition-colors leading-snug">
          {title}
        </h3>
        <p className="text-xs font-bold text-plum/70 mt-1">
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
            <span>{actionLabel || "View Verified Credential"}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <div className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-mono font-bold py-2.5 px-3 rounded-xl border border-plum/20 bg-cream/70 text-plum/80">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>{actionLabel || "Verified Conference Recognition"}</span>
          </div>
        )}
      </div>

    </div>
  );
}
