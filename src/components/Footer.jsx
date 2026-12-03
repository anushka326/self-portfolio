import React from 'react';
import { Mail, Heart } from 'lucide-react';
import { FlowerDoodle, SparkleDoodle, GithubIcon, LinkedinIcon, LeetCodeIcon } from './DoodleIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Journey', href: '#journey' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-cream border-t-2 border-plum mt-16 pt-16 pb-12 px-6 overflow-hidden">
      {/* Decorative background tape */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-6 bg-yellow border-2 border-dashed border-plum/30 transform -rotate-1 rounded-sm shadow-sm pointer-events-none"></div>

      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        
        {/* Mascot / Avatar Badge */}
        <div className="relative mb-6">
          <div className="w-16 h-16 rounded-2xl border-2 border-plum bg-pink overflow-hidden shadow-playful-sm p-1">
            <img
              src="/images/anushka-mascot.png"
              alt="Anushka Pise developer mascot avatar"
              width={64}
              height={64}
              loading="lazy"
              className="w-full h-full object-cover object-top rounded-xl"
            />
          </div>
          <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-yellow border border-plum flex items-center justify-center">
            <SparkleDoodle className="w-3.5 h-3.5" color="#30243D" />
          </div>
        </div>

        {/* Identity */}
        <h2 className="text-2xl sm:text-3xl font-black text-plum tracking-tight uppercase mb-2 font-sans">
          ANUSHKA PISE
        </h2>
        <p className="text-sm font-bold text-plum/70 max-w-md mb-6 font-mono">
          AI & Data Science Student • AI Developer • Problem Solver
        </p>

        {/* Quick Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 mb-8" aria-label="Footer Navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-bold text-plum/75 hover:text-pink-dark transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Social Media Links (GitHub, LinkedIn, LeetCode, Email) */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <a
            href="https://github.com/anushka326"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 rounded-full border-2 border-plum bg-white hover:bg-lavender text-plum flex items-center justify-center shadow-playful-sm hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
          >
            <GithubIcon className="w-4 h-4" color="#30243D" />
          </a>
          <a
            href="https://www.linkedin.com/in/anushka-p-978a8b327/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-full border-2 border-plum bg-white hover:bg-pink text-plum flex items-center justify-center shadow-playful-sm hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
          >
            <LinkedinIcon className="w-4 h-4" color="#30243D" />
          </a>
          <a
            href="https://leetcode.com/u/anushka-326/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="w-10 h-10 rounded-full border-2 border-plum bg-white hover:bg-mint text-plum flex items-center justify-center shadow-playful-sm hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
          >
            <LeetCodeIcon className="w-4 h-4" color="#30243D" />
          </a>
          <a
            href="mailto:anushkanpise@gmail.com"
            aria-label="Email"
            className="w-10 h-10 rounded-full border-2 border-plum bg-white hover:bg-yellow text-plum flex items-center justify-center shadow-playful-sm hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Copyright & Tech Stack */}
        <div className="pt-6 border-t-2 border-dashed border-plum/20 w-full max-w-md flex flex-col items-center gap-2 text-xs font-mono text-plum/60">
          <p>© {currentYear} Anushka Pise. The Developer's Playground.</p>
          <p className="flex items-center gap-1.5">
            Designed with <Heart className="w-3.5 h-3.5 text-pink-dark fill-pink-dark inline" /> using React, Tailwind CSS & Framer Motion
          </p>
        </div>

      </div>
    </footer>
  );
}
