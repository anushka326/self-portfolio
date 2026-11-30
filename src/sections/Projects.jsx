import React, { useState } from 'react';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { Sword, Sparkles } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Quests' },
    { id: 'ai', label: 'GenAI & RAG' },
    { id: 'vision', label: 'Vision & Multimodal' },
    { id: 'fullstack', label: 'Full-Stack & Systems' },
  ];

  const filteredProjects = projects.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'ai') {
      return (
        project.category.includes('AI') || 
        project.category.includes('RAG') || 
        project.category.includes('Agent') ||
        project.technologies.includes('LLMs') ||
        project.technologies.includes('Gemini API')
      );
    }
    if (filter === 'vision') {
      return (
        project.category.includes('Vision') || 
        project.category.includes('Multimodal') ||
        project.technologies.includes('Computer Vision') ||
        project.technologies.includes('GroundingDINO') ||
        project.technologies.includes('CNN')
      );
    }
    if (filter === 'fullstack') {
      return (
        project.category.includes('Full-Stack') || 
        project.category.includes('Systems') || 
        project.category.includes('Web') ||
        project.category.includes('Sustainability') ||
        project.technologies.includes('C++') ||
        project.technologies.includes('React')
      );
    }
    return true;
  });

  return (
    <section id="projects" className="relative py-20 px-6 max-w-6xl mx-auto">
      
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-plum/30 bg-yellow text-xs font-mono font-bold text-plum mb-3 shadow-playful-sm">
          <Sword className="w-3.5 h-3.5" />
          <span>Chapter 03 // Quest Log</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-plum uppercase tracking-tight">
          MY PROJECT QUESTS
        </h2>
        <p className="mt-2 text-sm sm:text-base text-plum/70 font-mono max-w-md mx-auto">
          "Every project is another problem solved."
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold font-mono transition-all border-2 border-plum ${
                filter === cat.id
                  ? 'bg-plum text-white shadow-playful-sm'
                  : 'bg-white text-plum hover:bg-cream shadow-playful-sm'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Gamified Callout Footer */}
      <div className="mt-14 text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white border-2 border-plum shadow-playful-sm text-xs font-mono text-plum">
          <Sparkles className="w-4 h-4 text-pink-dark" />
          <span className="font-bold">Next Quest:</span>
          <span className="text-plum/80">Advancing Scholarly Study Smart Agent and multi-modal AI architectures.</span>
        </div>
      </div>

    </section>
  );
}
