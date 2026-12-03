import React, { Suspense, lazy } from 'react';
import useChapterBackground from '../hooks/useChapterBackground';
import ScrollProgressBar from '../components/ScrollProgressBar';
import CustomCursor from '../components/CustomCursor';
import Navbar from '../components/Navbar';
import FloatingDoodles from '../components/FloatingDoodles';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Footer from '../components/Footer';

const Skills = lazy(() => import('../sections/Skills'));
const Projects = lazy(() => import('../sections/Projects'));
const Achievements = lazy(() => import('../sections/Achievements'));
const Journey = lazy(() => import('../sections/Journey'));
const Contact = lazy(() => import('../sections/Contact'));

function SectionSkeleton({ label = 'Loading section' }) {
  return (
    <div
      className="py-20 px-6 max-w-6xl mx-auto"
      aria-busy="true"
      aria-label={label}
    >
      <div className="h-6 w-40 mx-auto rounded-full bg-plum/10 animate-pulse mb-4" />
      <div className="h-10 w-72 max-w-full mx-auto rounded-2xl bg-plum/10 animate-pulse mb-10" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="h-64 rounded-3xl border-2 border-plum/15 bg-white/60 animate-pulse" />
        <div className="h-64 rounded-3xl border-2 border-plum/15 bg-white/60 animate-pulse hidden md:block" />
        <div className="h-64 rounded-3xl border-2 border-plum/15 bg-white/60 animate-pulse hidden lg:block" />
      </div>
    </div>
  );
}

/**
 * "THE DEVELOPER'S PLAYGROUND"
 * Anushka Pise — Redesigned Portfolio
 */
export default function PortfolioPlayground() {
  useChapterBackground();

  return (
    <div className="min-h-screen text-plum font-sans relative selection:bg-pink selection:text-plum">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-yellow focus:text-plum focus:border-2 focus:border-plum focus:shadow-playful-sm focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to content
      </a>

      {/* Top Fixed Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Desktop Custom Doodle Cursor */}
      <CustomCursor />

      {/* Floating Technical Doodles in background */}
      <FloatingDoodles />

      {/* Modern Floating Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="main-content" tabIndex={-1} className="relative z-10 w-full overflow-x-hidden focus:outline-none">
        {/* Section 01: Hero with Mascot & Letter-by-Letter Name Animation */}
        <Hero />

        {/* Section 02: About Me (Developer Story - Notebook Style) */}
        <About />

        {/* Section 03: Skills (Tech Universe - Lazy Loaded) */}
        <Suspense fallback={<SectionSkeleton label="Loading skills section" />}>
          <Skills />
        </Suspense>

        {/* Section 04: Projects (Completed Quests - Lazy Loaded) */}
        <Suspense fallback={<SectionSkeleton label="Loading projects section" />}>
          <Projects />
        </Suspense>

        {/* Section 05: Achievements (Unlocked Badges - Lazy Loaded) */}
        <Suspense fallback={<SectionSkeleton label="Loading achievements section" />}>
          <Achievements />
        </Suspense>

        {/* Section 06: Journey (Developer Roadmap - Lazy Loaded) */}
        <Suspense fallback={<SectionSkeleton label="Loading journey section" />}>
          <Journey />
        </Suspense>

        {/* Section 07: Contact (Let's Build Something Amazing - Lazy Loaded) */}
        <Suspense fallback={<SectionSkeleton label="Loading contact section" />}>
          <Contact />
        </Suspense>
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
