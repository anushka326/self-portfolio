import React from 'react';
import { motion } from 'framer-motion';
import { achievements } from '../data/achievements';
import AchievementCard from '../components/AchievementCard';
import { Trophy, CheckCircle2 } from 'lucide-react';
import { containerVariants, itemVariants, headingVariants, VIEWPORT_CONFIG } from '../utils/motionVariants';

export default function Achievements() {
  return (
    <section id="achievements" data-bg="#FFF9E6" className="relative py-20 px-6 max-w-6xl mx-auto">
      
      {/* Section Header */}
      <motion.div
        variants={headingVariants}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-plum/30 bg-pink text-xs font-mono font-bold text-plum mb-3 shadow-playful-sm">
          <Trophy className="w-3.5 h-3.5" />
          <span>Chapter 04 // Achievements</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-plum uppercase tracking-tight">
          UNLOCKED BADGES
        </h2>
        <p className="mt-2 text-sm sm:text-base text-plum/70 font-mono max-w-md mx-auto">
          "Verified certifications, publications, and learning milestones."
        </p>
      </motion.div>

      {/* Grid of Verified Badges */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {achievements.map((item) => (
          <motion.div key={item.id} variants={itemVariants} className="h-full">
            <AchievementCard achievement={item} />
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom Milestone Ribbon */}
      <motion.div
        variants={headingVariants}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="mt-14 max-w-3xl mx-auto bg-cream border-2 border-dashed border-plum/30 rounded-3xl p-5 flex items-center justify-center gap-3 text-center"
      >
        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
        <p className="text-xs sm:text-sm font-mono text-plum/80">
          All credentials independently verifiable through official issuing institutions.
        </p>
      </motion.div>

    </section>
  );
}
