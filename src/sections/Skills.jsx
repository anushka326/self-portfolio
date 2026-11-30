import React, { useState } from 'react';
import { skillCategories } from '../data/skills';
import SkillCard from '../components/SkillCard';
import { Sparkles, Terminal, Cpu } from 'lucide-react';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredCategories = activeTab === 'all'
    ? skillCategories
    : skillCategories.filter(cat => cat.id === activeTab);

  return (
    <section id="skills" className="relative py-20 px-6 max-w-6xl mx-auto">
      
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-plum/30 bg-mint text-xs font-mono font-bold text-plum mb-3 shadow-playful-sm">
          <Cpu className="w-3.5 h-3.5" />
          <span>Chapter 02 // Tech Arsenal</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-plum uppercase tracking-tight">
          MY TECH UNIVERSE
        </h2>
        <p className="mt-2 text-sm sm:text-base text-plum/70 font-mono max-w-md mx-auto">
          "The tools, languages, and models I use to turn problems into solutions."
        </p>

        {/* Gamified Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-full text-xs font-bold font-mono transition-all border-2 border-plum ${
              activeTab === 'all'
                ? 'bg-plum text-white shadow-playful-sm'
                : 'bg-white text-plum hover:bg-cream shadow-playful-sm'
            }`}
          >
            All Sectors ({skillCategories.length})
          </button>

          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold font-mono transition-all border-2 border-plum ${
                activeTab === cat.id
                  ? 'bg-plum text-white shadow-playful-sm'
                  : 'bg-white text-plum hover:bg-cream shadow-playful-sm'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {filteredCategories.map((category) => (
          <SkillCard key={category.id} category={category} />
        ))}
      </div>

      {/* Gamified Tech Note Footer */}
      <div className="mt-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream border-2 border-dashed border-plum/30 text-xs font-mono text-plum/80">
          <Sparkles className="w-3.5 h-3.5 text-pink-dark" />
          <span>Active Practice: Continuous algorithmic modeling, model tuning & daily development.</span>
        </div>
      </div>

    </section>
  );
}
