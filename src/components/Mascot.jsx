import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SparkleDoodle, FlowerDoodle } from './DoodleIcons';

/**
 * Animated Mascot Component
 * Displays the illustrated developer mascot with breathing & spring animations,
 * interactive speech bubble, and decorative cute developer stickers.
 */
export default function Mascot({ className = "" }) {
  const [speechBubbleText, setSpeechBubbleText] = useState("Let's build with AI! ✨");
  const [clickCount, setClickCount] = useState(0);

  const bubblePhrases = [
    "Let's build with AI! ✨",
    "Writing clean Python code 🐍",
    "Optimizing ML models! 🚀",
    "Welcome to my Playground! 🎨",
    "Curiosity is my superpower 💡",
    "Coffee + Code = Solutions ☕"
  ];

  const handleMascotClick = () => {
    const nextCount = clickCount + 1;
    setClickCount(nextCount);
    setSpeechBubbleText(bubblePhrases[nextCount % bubblePhrases.length]);
  };

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      {/* Speech Bubble */}
      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
        className="absolute -top-12 md:-top-16 z-30 cursor-pointer"
        onClick={handleMascotClick}
      >
        <div className="relative bg-white border-2 border-plum px-4 py-2 rounded-2xl shadow-playful-sm text-xs sm:text-sm font-bold text-plum flex items-center gap-2 group hover:bg-yellow-light transition-colors">
          <span>{speechBubbleText}</span>
          <span className="text-xs text-plum/50 font-mono hidden sm:inline">(tap me)</span>
          {/* Speech bubble pointer */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b-2 border-r-2 border-plum transform rotate-45"></div>
        </div>
      </motion.div>

      {/* Decorative Pastel Backing Halo */}
      <div className="absolute inset-2 sm:inset-4 bg-lavender/50 rounded-3xl transform rotate-3 border-2 border-dashed border-plum/20 -z-10"></div>
      <div className="absolute inset-2 sm:inset-4 bg-pink/40 rounded-3xl transform -rotate-2 border-2 border-plum/20 -z-10"></div>

      {/* Mascot Animated Container */}
      <motion.div
        initial={{ y: 80, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{
          type: "spring",
          damping: 15,
          stiffness: 90,
          delay: 0.2
        }}
        className="relative group cursor-pointer"
        onClick={handleMascotClick}
      >
        {/* Gentle Idle Floating / Breathing Animation */}
        <div className="animate-float">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[26rem] lg:h-[26rem] rounded-3xl overflow-hidden border-2 border-plum shadow-playful-lg bg-cream">
            <img
              src="/images/anushka-mascot.png"
              alt="Anushka Pise - Developer Mascot illustration with laptop and desk"
              className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
              loading="eager"
            />
          </div>
        </div>

        {/* Decorative corner stickers */}
        <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-yellow border-2 border-plum flex items-center justify-center shadow-playful-sm transform -rotate-12">
          <SparkleDoodle className="w-4 h-4" color="#30243D" />
        </div>
        
        <div className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full bg-pink border-2 border-plum flex items-center justify-center shadow-playful-sm transform rotate-12">
          <FlowerDoodle className="w-6 h-6" color="#30243D" />
        </div>

        {/* Mini status pill */}
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border-2 border-plum px-3 py-1 rounded-full text-[11px] font-mono font-bold text-plum shadow-playful-sm flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Status: Coding AI Quests</span>
        </div>
      </motion.div>
    </div>
  );
}
