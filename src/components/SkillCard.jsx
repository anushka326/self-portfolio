import React from 'react';
import { Code, Brain, Cpu, Layout, Database, Wrench, BookOpen } from 'lucide-react';
import TiltCard from './TiltCard';

export default function SkillCard({ category }) {
  const { title, tagline, accent, skills } = category;

  const iconMap = {
    programming: Code,
    "ai-ml": Brain,
    "ai-frameworks": Cpu,
    "backend-frontend": Layout,
    databases: Database,
    tools: Wrench,
    "core-cs": BookOpen,
  };

  const IconComponent = iconMap[category.id] || Code;

  const headerColors = {
    yellow: "bg-yellow text-plum border-plum",
    pink: "bg-pink text-plum border-plum",
    mint: "bg-mint text-plum border-plum",
    lavender: "bg-lavender text-plum border-plum",
  };

  return (
    <TiltCard className="flex flex-col h-full bg-white border-2 border-plum rounded-3xl p-6 shadow-playful hover:shadow-playful-lg transition-shadow duration-300">
      
      {/* Category Header */}
      <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-dashed border-plum/20">
        <div className={`w-10 h-10 rounded-2xl border-2 flex items-center justify-center shadow-playful-sm ${headerColors[accent] || "bg-yellow text-plum border-plum"}`}>
          <IconComponent className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-extrabold text-lg text-plum leading-tight">
            {title}
          </h3>
          <p className="text-xs text-plum/70 font-medium">
            {tagline}
          </p>
        </div>
      </div>

      {/* Skills Badges List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="group flex flex-col p-3 rounded-2xl border border-plum/20 bg-cream/60 hover:bg-white hover:border-plum hover:shadow-playful-sm transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-sm text-plum group-hover:text-pink-dark transition-colors">
                {skill.name}
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-white border border-plum/20 text-plum/70">
                {skill.level}
              </span>
            </div>
            <p className="text-[11px] text-plum/60 font-medium line-clamp-1">
              {skill.note}
            </p>
          </div>
        ))}
      </div>

    </TiltCard>
  );
}
