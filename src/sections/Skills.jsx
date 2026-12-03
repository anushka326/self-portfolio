import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skillCategories } from '../data/skills';
import SkillCard from '../components/SkillCard';
import { Sparkles, Cpu } from 'lucide-react';
import { containerVariants, itemVariants, headingVariants, VIEWPORT_CONFIG } from '../utils/motionVariants';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');
  const gridRef = useRef(null);
  const isGridInView = useInView(gridRef, { once: true, amount: 0.05 });

  const filteredCategories = activeTab === 'all'
    ? skillCategories
    : skillCategories.filter(cat => cat.id === activeTab);

  return (
    <section id="skills" data-bg="#EEF6FF" className="relative py-20 px-6 max-w-6xl mx-auto">
      
      {/* Section Header */}
      <motion.div
        variants={headingVariants}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="text-center mb-12"
      >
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
            type="button"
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
              type="button"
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
      </motion.div>

      {/* Skills Grid */}
      <div ref={gridRef}>
        <motion.div
          key={activeTab}
          variants={containerVariants}
          initial="hidden"
          animate={isGridInView ? 'show' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-7"
        >
          {filteredCategories.map((category) => (
            <motion.div key={category.id} variants={itemVariants} className="h-full">
              <SkillCard category={category} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Gamified Tech Note Footer */}
      <motion.div
        variants={headingVariants}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="mt-12 text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream border-2 border-dashed border-plum/30 text-xs font-mono text-plum/80">
          <Sparkles className="w-3.5 h-3.5 text-pink-dark" />
          <span>Active Practice: Continuous algorithmic modeling, model tuning & daily development.</span>
        </div>
      </motion.div>

    </section>
  );
}
