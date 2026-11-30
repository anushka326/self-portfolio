import React from 'react';
import { journeyMilestones } from '../data/journey';
import { Compass } from 'lucide-react';

export default function Journey() {
  const badgeThemeMap = {
    yellow: "bg-yellow text-plum",
    mint: "bg-mint text-plum",
    lavender: "bg-lavender text-plum",
    pink: "bg-pink text-plum",
  };

  return (
    <section id="journey" className="relative py-20 px-6 max-w-5xl mx-auto overflow-hidden">
      
      {/* Section Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-plum/30 bg-lavender text-xs font-mono font-bold text-plum mb-3 shadow-playful-sm">
          <Compass className="w-3.5 h-3.5" />
          <span>Chapter 05 // The Roadmap</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-plum uppercase tracking-tight">
          MY DEVELOPER JOURNEY
        </h2>
        <p className="mt-2 text-sm sm:text-base text-plum/70 font-mono max-w-md mx-auto">
          "From core programming foundations to intelligent AI solutions."
        </p>
      </div>

      {/* Vertical Timeline Container */}
      <div className="relative">
        
        {/* Center Line (Desktop) / Left Line (Mobile) */}
        <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-1 bg-plum/20 -translate-x-1/2 border-dashed border-l-2 border-plum pointer-events-none"></div>

        <div className="space-y-12 relative">
          {journeyMilestones.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={item.step}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content Card (Desktop: 50% width) */}
                <div className="w-full md:w-1/2 pl-14 md:pl-0">
                  <div className={`relative bg-white border-2 border-plum rounded-3xl p-6 sm:p-7 shadow-playful hover:shadow-playful-lg hover:-translate-y-1 transition-all duration-300`}>
                    
                    {/* Step Number Tag & Category */}
                    <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b-2 border-dashed border-plum/15">
                      <span className={`font-mono text-xs font-black px-2.5 py-0.5 rounded-full border border-plum ${badgeThemeMap[item.themeColor]}`}>
                        MILESTONE #{item.step}
                      </span>
                      <span className="text-xs font-mono font-bold text-plum/60">
                        {item.category}
                      </span>
                    </div>

                    {/* Milestone Title & Subtitle */}
                    <h3 className="text-lg sm:text-xl font-black text-plum mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs font-bold text-pink-dark mb-3">
                      {item.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-plum/80 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-plum/10">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-cream border border-plum/20 text-plum"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>

                {/* Milestone Node Badge (Center on Desktop, Left on Mobile) */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border-2 border-plum bg-yellow shadow-playful-sm flex items-center justify-center z-10">
                  <span className="font-mono text-xs font-black text-plum">
                    {item.step}
                  </span>
                </div>

                {/* Empty Half to balance desktop alternating grid */}
                <div className="hidden md:block w-1/2"></div>
              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
}
