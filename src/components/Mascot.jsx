import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SparkleDoodle, FlowerDoodle } from './DoodleIcons';

const SECTION_BUBBLE_TEXT = {
  hero: "Hi, I'm Anushka!",
  about: "Here's my story",
  skills: "My toolkit",
  projects: "Hover the cards!",
  achievements: "Fun wins",
  journey: "My path so far",
  contact: "Let's talk!",
};

/**
 * Animated Mascot Component
 * Renders the transparent-background developer mascot with sticker drop-shadow,
 * gentle infinite floating motion, and a section-aware speech bubble.
 */
export default function Mascot({ className = "" }) {
  const [activeSection, setActiveSection] = useState("hero");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const observed = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            if (id && SECTION_BUBBLE_TEXT[id]) {
              setActiveSection(id);
            }
          }
        });
      },
      {
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      }
    );

    const observeSections = () => {
      document.querySelectorAll("section[id]").forEach((section) => {
        if (!observed.has(section)) {
          observed.add(section);
          observer.observe(section);
        }
      });
    };

    observeSections();
    const mutationObserver = new MutationObserver(observeSections);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  const bubbleText = SECTION_BUBBLE_TEXT[activeSection] || SECTION_BUBBLE_TEXT.hero;

  return (
    <div className={`relative flex flex-col items-center justify-center select-none pt-10 sm:pt-12 md:pt-14 ${className}`}>
      {/* Speech Bubble */}
      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1.0, type: "spring", stiffness: 200 }}
        className="absolute top-0 z-30"
      >
        <div className="relative bg-white border-2 border-plum px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-2xl shadow-playful-sm text-xs sm:text-sm font-bold text-plum flex items-center justify-center min-w-[140px]">
          <AnimatePresence mode="wait">
            <motion.span
              key={activeSection}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
              transition={{ duration: 0.22 }}
              className="inline-block whitespace-nowrap"
            >
              {bubbleText}
            </motion.span>
          </AnimatePresence>
          {/* Speech bubble pointer */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b-2 border-r-2 border-plum transform rotate-45"></div>
        </div>
      </motion.div>

      {/* Mascot Entrance Container */}
      <motion.div
        initial={{ y: 50, opacity: 0, scale: 0.92 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{
          type: "spring",
          damping: 15,
          stiffness: 90,
          delay: 0.2,
        }}
        className="relative group"
      >
        {/* Gentle Infinite Floating Animation */}
        <motion.div
          animate={shouldReduceMotion ? { y: 0 } : { y: [0, -10, 0] }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative"
        >
          <div className="relative w-44 h-44 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[26rem] lg:h-[26rem] flex items-center justify-center">
            <img
              src="/images/anushka-mascot.png"
              alt="Anushka Pise - Developer Mascot illustration with laptop and desk"
              width={416}
              height={416}
              loading="eager"
              className="w-full h-full object-contain drop-shadow-[0_6px_0_rgba(0,0,0,0.15)] transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>

          {/* Subtle Decorative Stickers */}
          <div className="hidden sm:flex absolute -top-1 left-2 w-7 h-7 rounded-full bg-yellow border-2 border-plum items-center justify-center shadow-playful-sm transform -rotate-12">
            <SparkleDoodle className="w-3.5 h-3.5" color="#30243D" />
          </div>

          <div className="hidden sm:flex absolute bottom-2 right-2 w-9 h-9 rounded-full bg-pink border-2 border-plum items-center justify-center shadow-playful-sm transform rotate-12">
            <FlowerDoodle className="w-5 h-5" color="#30243D" />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
