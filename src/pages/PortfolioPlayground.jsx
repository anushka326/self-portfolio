import React from 'react';
import Navbar from '../components/Navbar';
import FloatingDoodles from '../components/FloatingDoodles';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Achievements from '../sections/Achievements';
import Journey from '../sections/Journey';
import Contact from '../sections/Contact';
import Footer from '../components/Footer';

/**
 * "THE DEVELOPER'S PLAYGROUND"
 * Anushka Pise — Redesigned Portfolio
 */
export default function PortfolioPlayground() {
  return (
    <div className="min-h-screen bg-cream text-plum font-sans relative selection:bg-pink selection:text-plum">
      
      {/* Floating Technical Doodles in background */}
      <FloatingDoodles />

      {/* Modern Floating Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10 w-full overflow-x-hidden">
        {/* Section 01: Hero with Mascot & Letter-by-Letter Name Animation */}
        <Hero />

        {/* Section 02: About Me (Developer Story - Notebook Style) */}
        <About />

        {/* Section 03: Skills (Tech Universe - Interactive Badges) */}
        <Skills />

        {/* Section 04: Projects (Completed Quests - Gamified Cards) */}
        <Projects />

        {/* Section 05: Achievements (Unlocked Badges - Verified Certifications) */}
        <Achievements />

        {/* Section 06: Journey (Developer Roadmap - Vertical Timeline) */}
        <Journey />

        {/* Section 07: Contact (Let's Build Something Amazing) */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
