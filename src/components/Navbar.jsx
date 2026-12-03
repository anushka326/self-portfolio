import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FlowerDoodle } from './DoodleIcons';

const NAV_LINKS = [
  { name: 'Home', href: '#hero', id: 'hero' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Achievements', href: '#achievements', id: 'achievements' },
  { name: 'Journey', href: '#journey', id: 'journey' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observed = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0,
      }
    );

    const observeNavSections = () => {
      NAV_LINKS.forEach((link) => {
        const section = document.getElementById(link.id);
        if (section && !observed.has(section)) {
          observed.add(section);
          observer.observe(section);
        }
      });
    };

    observeNavSections();
    const mutationObserver = new MutationObserver(observeNavSections);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 pb-2 transition-all duration-300">
      <div className={`max-w-5xl mx-auto rounded-full border-2 border-plum transition-all duration-300 ${
        isScrolled 
          ? 'bg-cream/95 backdrop-blur-md shadow-playful py-2 px-5' 
          : 'bg-white/90 backdrop-blur-sm shadow-playful-sm py-2.5 px-6'
      } flex items-center justify-between`}>
        
        {/* Brand / Logo */}
        <a 
          href="#hero" 
          className="flex items-center gap-2 group cursor-pointer rounded-full"
          aria-label="Anushka Pise - Home"
        >
          <div className="w-8 h-8 rounded-full bg-pink border border-plum flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-playful-sm">
            <FlowerDoodle className="w-5 h-5" color="#30243D" />
          </div>
          <span className="font-extrabold text-lg md:text-xl tracking-wide text-plum uppercase font-sans">
            ANUSHKA<span className="text-pink-dark">.DEV</span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative px-3 py-1.5 rounded-full text-xs lg:text-sm font-bold tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-plum hover:bg-lavender/60 hover:text-plum'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-plum shadow-playful-sm -z-10"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden sm:flex items-center">
          <a
            href="#contact"
            className="text-xs font-bold px-4 py-2 rounded-full border-2 border-plum bg-yellow hover:bg-yellow-dark text-plum shadow-playful-sm hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] transition-all"
          >
            Say Hello 👋
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-full border-2 border-plum bg-cream shadow-playful-sm p-1.5"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          <span className={`w-5 h-0.5 bg-plum transition-all duration-200 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
          <span className={`w-5 h-0.5 bg-plum my-1 transition-all duration-200 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-5 h-0.5 bg-plum transition-all duration-200 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[70px] z-40 bg-plum/40 backdrop-blur-sm md:hidden p-4 flex flex-col items-center">
          <div className="w-full max-w-sm bg-cream border-2 border-plum rounded-3xl p-6 shadow-playful-lg flex flex-col gap-3">
            <div className="flex items-center justify-between pb-3 border-b-2 border-dashed border-plum/20">
              <span className="font-mono text-xs uppercase tracking-widest text-plum/70">Navigation Control</span>
              <span className="text-xs font-bold px-2 py-0.5 bg-pink/50 rounded-full border border-plum/30">Playground</span>
            </div>
            
            <nav className="flex flex-col gap-2 pt-2">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl font-bold text-sm tracking-wide border-2 border-plum transition-all flex items-center justify-between ${
                    activeSection === link.id
                      ? 'bg-plum text-white shadow-playful-sm'
                      : 'bg-white text-plum hover:bg-lavender/50'
                  }`}
                >
                  <span>{link.name}</span>
                  <span className="text-xs opacity-60 font-mono">#0{idx + 1}</span>
                </a>
              ))}
            </nav>

            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Resume download is currently disabled"
              className="mt-3 text-center py-2.5 rounded-xl font-bold text-sm border-2 border-dashed border-plum/40 bg-cream/80 text-plum/50 shadow-playful-sm cursor-not-allowed opacity-70"
            >
              📄 Download Resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
