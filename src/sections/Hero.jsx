import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FileText, Sparkles, Terminal } from 'lucide-react';
import Mascot from '../components/Mascot';
import { 
  CodeDoodle, 
  LightbulbDoodle, 
  AiBracketsDoodle, 
  StarDoodle, 
  CoffeeDoodle 
} from '../components/DoodleIcons';

const FIRST_NAME = "ANUSHKA";
const LAST_NAME = "PISE";

// Rotating professional taglines
const TAGLINES = [
  "AI Developer",
  "Machine Learning Enthusiast",
  "Problem Solver",
  "Creative Technologist"
];

// Stagger letter variants for name animation
const letterContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.7, // Triggered after girl starts appearing
    },
  },
};

const letterChildVariants = {
  hidden: { 
    opacity: 0, 
    y: 28,
    scale: 0.8
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 140,
    },
  },
};

export default function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayedTagline, setDisplayedTagline] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Tagline typing effect
  useEffect(() => {
    const currentFullTagline = TAGLINES[taglineIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedTagline(currentFullTagline.slice(0, displayedTagline.length + 1));
        setTypingSpeed(85);

        if (displayedTagline === currentFullTagline) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayedTagline(currentFullTagline.slice(0, displayedTagline.length - 1));
        setTypingSpeed(45);

        if (displayedTagline === "") {
          setIsDeleting(false);
          setTaglineIndex((prev) => (prev + 1) % TAGLINES.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedTagline, isDeleting, taglineIndex, typingSpeed]);

  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] flex items-center justify-center pt-28 md:pt-32 pb-16 px-6 overflow-hidden"
    >
      {/* Decorative Hero Doodles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 left-[8%] animate-float hidden lg:block opacity-60">
          <CodeDoodle className="w-8 h-8" color="#30243D" />
        </div>
        <div className="absolute top-36 right-[12%] animate-sparkle hidden lg:block">
          <StarDoodle className="w-6 h-6" color="#FFE49B" />
        </div>
        <div className="absolute bottom-20 left-[12%] animate-float-slow hidden md:block opacity-60">
          <AiBracketsDoodle className="w-9 h-9" color="#30243D" />
        </div>
        <div className="absolute top-28 right-[32%] animate-float hidden md:block opacity-50">
          <LightbulbDoodle className="w-7 h-7" color="#FFE49B" />
        </div>
        <div className="absolute bottom-28 right-[6%] animate-wiggle hidden lg:block opacity-50">
          <CoffeeDoodle className="w-8 h-8" color="#F7B8CC" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
        
        {/* On Mobile: Mascot rendered on Top. On Desktop: Right side */}
        <div className="md:hidden flex justify-center w-full">
          <Mascot />
        </div>

        {/* Left Column: Name & Professional Introduction */}
        <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left z-10">
          
          {/* Welcome Pill Tag */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-2 border-plum bg-white shadow-playful-sm text-xs font-mono font-bold text-plum mb-5"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-dark" />
            <span>Welcome to The Developer's Playground</span>
          </motion.div>

          {/* Sequential Letter-by-Letter Name Animation: ANUSHKA PISE */}
          <div className="mb-4">
            <span className="block text-sm sm:text-base font-mono uppercase font-bold text-plum/70 tracking-widest mb-1">
              Hi, my name is
            </span>
            
            <motion.h1 
              variants={letterContainerVariants}
              initial="hidden"
              animate="visible"
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] select-none flex flex-wrap justify-center md:justify-start gap-x-3 sm:gap-x-4"
              aria-label="Anushka Pise"
            >
              {/* First Name: ANUSHKA with pastel pink/yellow accenting */}
              <span className="inline-flex">
                {FIRST_NAME.split("").map((char, index) => (
                  <motion.span
                    key={`first-${index}`}
                    variants={letterChildVariants}
                    className="inline-block text-plum hover:text-pink-dark hover:-translate-y-1 transition-colors duration-150 relative"
                  >
                    {char}
                    {index === 0 && (
                      <span className="absolute -bottom-1 left-0 right-0 h-2 bg-pink/60 rounded-full -z-10 transform -rotate-2"></span>
                    )}
                  </motion.span>
                ))}
              </span>

              {/* Last Name: PISE with pastel lavender accenting */}
              <span className="inline-flex">
                {LAST_NAME.split("").map((char, index) => (
                  <motion.span
                    key={`last-${index}`}
                    variants={letterChildVariants}
                    className="inline-block text-plum hover:text-lavender-dark hover:-translate-y-1 transition-colors duration-150 relative"
                  >
                    {char}
                    {index === 0 && (
                      <span className="absolute -bottom-1 left-0 right-0 h-2 bg-lavender/80 rounded-full -z-10 transform rotate-2"></span>
                    )}
                  </motion.span>
                ))}
              </span>
            </motion.h1>
          </div>

          {/* STEP 4: Professional Introduction & Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="w-full max-w-xl mb-6"
          >
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-plum/90 mb-2 font-sans">
              AI & Data Science Student
            </h2>
            <p className="text-sm sm:text-base text-plum/80 leading-relaxed font-normal">
              Building Intelligent Solutions for Real-World Problems.
            </p>

            {/* Rotating Professional Tagline with Typing Effect */}
            <div className="mt-4 inline-flex items-center gap-2 bg-white/80 border-2 border-plum px-4 py-2 rounded-2xl shadow-playful-sm font-mono text-xs sm:text-sm text-plum">
              <Terminal className="w-4 h-4 text-pink-dark shrink-0" />
              <span className="font-semibold text-plum/70">focus:</span>
              <span className="font-bold text-plum min-h-[1.5em] inline-flex items-center">
                {displayedTagline}
                <span className="w-2 h-4 bg-plum ml-1 animate-blink inline-block"></span>
              </span>
            </div>
          </motion.div>

          {/* STEP 5: Interactive CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#about"
              className="btn-playful-primary text-sm sm:text-base py-3.5 px-7 flex items-center justify-center gap-2"
            >
              <span>Explore My World</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </a>

            <a
              href="/Resume.pdf"
              download="Anushka_Resume.pdf"
              className="btn-playful text-sm sm:text-base py-3.5 px-7 flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 text-plum" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Subtle social proof / quick highlight pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.6 }}
            className="mt-8 flex items-center gap-3 text-xs font-mono text-plum/60"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>5+ Quests Completed • Certified in Agentic AI & Analytics</span>
          </motion.div>

        </div>

        {/* Right Column: Desktop Mascot */}
        <div className="hidden md:flex md:col-span-5 justify-center lg:justify-end z-10">
          <Mascot />
        </div>

      </div>
    </section>
  );
}
