import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowDown, FileText, Sparkles, Terminal } from 'lucide-react';
import useTypewriter from '../hooks/useTypewriter';
import useCountUp from '../hooks/useCountUp';
import triggerConfetti from '../utils/confettiBurst';
import MagneticButton from '../components/MagneticButton';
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
  "RAG & LLM Engineer",
  "Full-Stack Builder",
  "ML Enthusiast"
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

const PROOF_STATS = [
  { value: 9.12, decimals: 2, label: "CGPA", bgClass: "bg-yellow-light" },
  { value: 1, decimals: 0, label: "IEEE Publication", bgClass: "bg-mint-light" },
  { value: 5, decimals: 0, label: "AI Projects Shipped", bgClass: "bg-lavender-light" },
  { value: 1, decimals: 0, label: "Best Presentation Award", bgClass: "bg-pink-light" },
];

function ProofStatCard({ stat, index, isInView }) {
  const animatedValue = useCountUp(stat.value, isInView, {
    duration: 1500,
    decimals: stat.decimals,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.5, delay: 0.1 * index, ease: "easeOut" }}
      className={`${stat.bgClass} border-2 border-plum rounded-2xl p-3 sm:p-3.5 shadow-playful-sm text-center md:text-left`}
    >
      <div className="text-2xl sm:text-3xl font-black text-plum font-mono leading-none">
        {animatedValue}
      </div>
      <div className="mt-1.5 text-[11px] sm:text-xs font-semibold text-plum/75 leading-tight">
        {stat.label}
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const displayedTagline = useTypewriter(TAGLINES);
  const proofRef = useRef(null);
  const isProofInView = useInView(proofRef, { once: true, amount: 0.2 });

  return (
    <section 
      id="hero" 
      data-bg="#FFF5EE"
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
        <div className="md:hidden flex justify-center w-full mb-2">
          <Mascot className="mx-auto" />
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

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6, ease: "easeOut" }}
            className="text-lg italic text-plum/80 leading-relaxed mb-4 max-w-full"
          >
            Teaching machines to read, see and reason, for real-world problems.
          </motion.p>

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
            <div className="mt-4 inline-flex items-center gap-2 bg-white/80 border-2 border-plum px-4 py-2 rounded-2xl shadow-playful-sm font-mono text-xs sm:text-sm text-plum min-w-[min(22rem,100%)]">
              <Terminal className="w-4 h-4 text-pink-dark shrink-0" />
              <span className="font-semibold text-plum/70 shrink-0">focus:</span>
              <span className="font-bold text-plum min-h-[1.5em] inline-flex items-center whitespace-pre">
                {displayedTagline}
                <span className="w-[3px] h-4 bg-plum ml-1 animate-blink motion-reduce:animate-none inline-block shrink-0" aria-hidden="true"></span>
              </span>
            </div>
          </motion.div>

          {/* STEP 5: Availability Badge & Interactive CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="flex flex-col items-center md:items-start w-full"
          >
            {/* Availability Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mint-light border-2 border-plum shadow-playful-sm text-xs font-mono font-bold text-plum mb-4">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Open to internships &amp; opportunities</span>
            </div>

            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <MagneticButton disabled className="w-full sm:w-auto">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Resume download is currently disabled"
                  onClick={(e) => triggerConfetti(e.currentTarget)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold text-sm sm:text-base py-3.5 px-7 rounded-full border-2 border-dashed border-plum/40 bg-cream/80 text-plum/50 shadow-playful-sm cursor-not-allowed opacity-70"
                >
                  <FileText className="w-4 h-4 text-plum/50" />
                  <span>Download Resume</span>
                </button>
              </MagneticButton>

              <MagneticButton className="w-full sm:w-auto">
                <a
                  href="#projects"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold text-sm sm:text-base py-3.5 px-7 rounded-full border-2 border-plum bg-white hover:bg-lavender text-plum shadow-playful hover:shadow-playful-lg hover:-translate-y-1 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  <span>View Projects</span>
                  <ArrowDown className="w-4 h-4 text-plum" />
                </a>
              </MagneticButton>
            </div>
          </motion.div>

          {/* STEP 6: Animated Proof Strip */}
          <div
            ref={proofRef}
            className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl"
          >
            {PROOF_STATS.map((stat, index) => (
              <ProofStatCard
                key={stat.label}
                stat={stat}
                index={index}
                isInView={isProofInView}
              />
            ))}
          </div>

        </div>

        {/* Right Column: Desktop Mascot */}
        <div className="hidden md:flex md:col-span-5 justify-center lg:justify-end z-10">
          <Mascot />
        </div>

      </div>
    </section>
  );
}
