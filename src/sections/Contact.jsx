import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, Check, Copy, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from '../components/DoodleIcons';
import MagneticButton from '../components/MagneticButton';
import triggerConfetti from '../utils/confettiBurst';
import { containerVariants, itemVariants, headingVariants, VIEWPORT_CONFIG } from '../utils/motionVariants';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const emailAddress = "anushkanpise@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" data-bg="#FDECEC" className="relative py-20 px-6 max-w-4xl mx-auto">
      
      {/* Contact Card Container */}
      <motion.div
        variants={headingVariants}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT_CONFIG}
        className="relative bg-white border-2 border-plum rounded-3xl p-8 sm:p-12 shadow-playful-lg overflow-hidden"
      >
        
        {/* Notebook Paper ruled line background accent */}
        <div className="absolute inset-0 bg-doodle-dots pointer-events-none"></div>

        {/* Decorative Tape on top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-pink/80 border-b-2 border-x-2 border-dashed border-plum/30 rounded-b-sm"></div>

        <div className="relative z-10 text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-plum/30 bg-yellow text-xs font-mono font-bold text-plum mb-4 shadow-playful-sm">
            <Mail className="w-3.5 h-3.5" />
            <span>Connect & Collaborate</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-plum uppercase tracking-tight mb-3">
            LET'S BUILD SOMETHING AMAZING!
          </h2>
          <p className="text-sm sm:text-base text-plum/80 max-w-lg mx-auto mb-8 font-sans leading-relaxed">
            I'm always excited to discuss new AI projects, open source collaborations, internship opportunities, or simply exchange thoughts on machine learning and tech.
          </p>

          {/* Quick Copy Email Box */}
          <div className="max-w-md mx-auto mb-8 p-3 rounded-2xl border-2 border-plum bg-cream flex items-center justify-between gap-3 shadow-playful-sm">
            <div className="flex items-center gap-2.5 pl-2 overflow-hidden">
              <Mail className="w-4 h-4 text-pink-dark shrink-0" />
              <span className="font-mono font-bold text-xs sm:text-sm text-plum truncate">
                {emailAddress}
              </span>
            </div>

            <button
              onClick={handleCopyEmail}
              className="px-3.5 py-2 rounded-xl text-xs font-bold font-mono border-2 border-plum bg-white hover:bg-yellow text-plum transition-all flex items-center gap-1.5 shrink-0 shadow-sm cursor-pointer"
              title="Copy email to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Direct Action Links Grid (Email, GitHub, LinkedIn, LeetCode) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto"
          >
            
            {/* Send Mail */}
            <motion.div variants={itemVariants}>
              <MagneticButton>
                <a
                  href={`mailto:${emailAddress}`}
                  className="btn-playful-primary w-full py-3 px-3 text-xs sm:text-sm flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Email</span>
                </a>
              </MagneticButton>
            </motion.div>

            {/* GitHub */}
            <motion.div variants={itemVariants}>
              <MagneticButton>
                <a
                  href="https://github.com/anushka326"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-playful w-full py-3 px-3 text-xs sm:text-sm flex items-center justify-center gap-1.5"
                >
                  <GithubIcon className="w-3.5 h-3.5" color="#30243D" />
                  <span>GitHub</span>
                </a>
              </MagneticButton>
            </motion.div>

            {/* LinkedIn */}
            <motion.div variants={itemVariants}>
              <MagneticButton>
                <a
                  href="https://www.linkedin.com/in/anushka-p-978a8b327/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-playful w-full py-3 px-3 text-xs sm:text-sm flex items-center justify-center gap-1.5"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" color="#30243D" />
                  <span>LinkedIn</span>
                </a>
              </MagneticButton>
            </motion.div>

            {/* LeetCode */}
            <motion.div variants={itemVariants}>
              <MagneticButton>
                <a
                  href="https://leetcode.com/u/anushka-326/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-playful w-full py-3 px-3 text-xs sm:text-sm flex items-center justify-center gap-1.5"
                >
                  <LeetCodeIcon className="w-3.5 h-3.5" color="#30243D" />
                  <span>LeetCode</span>
                </a>
              </MagneticButton>
            </motion.div>

          </motion.div>

          {/* Resume Download CTA (Disabled) */}
          <div className="mt-8 pt-6 border-t-2 border-dashed border-plum/15 flex flex-col sm:flex-row items-center justify-center gap-4">
            <span className="text-xs font-mono font-bold text-plum/70">
              Want a comprehensive look at my background?
            </span>
            <MagneticButton disabled>
              <button
                type="button"
                disabled
                aria-disabled="true"
                title="Resume download is currently disabled"
                onClick={(e) => triggerConfetti(e.currentTarget)}
                className="inline-flex items-center gap-2 text-xs font-bold font-mono px-4 py-2 rounded-full border-2 border-dashed border-plum/40 bg-cream/80 text-plum/50 shadow-playful-sm cursor-not-allowed opacity-70"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Download Official Resume.pdf</span>
              </button>
            </MagneticButton>
          </div>

        </div>

      </motion.div>

    </section>
  );
}
