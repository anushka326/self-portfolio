import React from 'react';
import { 
  CodeDoodle, 
  AiBracketsDoodle, 
  CurlyBracesDoodle,
  LaptopDoodle, 
  ComputerDoodle,
  LightbulbDoodle, 
  BrainDoodle, 
  NeuralNetDoodle,
  DatabaseDoodle, 
  StarDoodle, 
  SparkleDoodle, 
  BinaryDoodle, 
  CloudDoodle,
  CursorDoodle,
  KeyboardDoodle
} from './DoodleIcons';

/**
 * Floating decorative technical doodles scattered softly across the entire background.
 * - Minimal, delicate hand-drawn outlines.
 * - Soft pastel palette (#DCCBFF, #F7B8CC, #BCE8D5, #FFE49B, and soft #30243D).
 * - Low opacity (20% - 35%) so they never distract or crowd the content.
 * - Fully pointer-events-none and z-0 to stay strictly behind cards, buttons and text.
 * - Responsive: subtle accents visible on mobile with desktop-expanded distribution.
 * - CSS-only lightweight animations respecting prefers-reduced-motion.
 */
export default function FloatingDoodles() {
  const doodleItems = [
    // --- 01. Hero & Top Header Area (0% - 15%) ---
    { Component: CodeDoodle, color: "#30243D", top: "3%", left: "3%", anim: "animate-doodle-float", size: "w-6 h-6", opacity: "opacity-25 md:opacity-35", hideMobile: false },
    { Component: StarDoodle, color: "#FFE49B", top: "6%", right: "5%", anim: "animate-sparkle", size: "w-5 h-5", opacity: "opacity-30 md:opacity-40", hideMobile: false },
    { Component: CurlyBracesDoodle, color: "#DCCBFF", top: "10%", left: "5%", anim: "animate-doodle-alt", size: "w-6 h-6", opacity: "opacity-25 md:opacity-35", hideMobile: true },
    { Component: CursorDoodle, color: "#30243D", top: "14%", right: "4%", anim: "animate-doodle-float", size: "w-5 h-5", opacity: "opacity-25 md:opacity-35", hideMobile: false },

    // --- 02. About & Developer Story Area (18% - 30%) ---
    { Component: CloudDoodle, color: "#BCE8D5", top: "19%", left: "4%", anim: "animate-doodle-fade", size: "w-7 h-6", opacity: "opacity-30 md:opacity-40", hideMobile: true },
    { Component: BinaryDoodle, color: "#30243D", code: "1010", top: "23%", right: "6%", anim: "animate-doodle-float", size: "w-10 h-5", opacity: "opacity-25 md:opacity-30", hideMobile: true },
    { Component: LightbulbDoodle, color: "#FFE49B", top: "27%", left: "3%", anim: "animate-doodle-alt", size: "w-6 h-6", opacity: "opacity-30 md:opacity-40", hideMobile: false },

    // --- 03. Technical Skills Universe (32% - 46%) ---
    { Component: NeuralNetDoodle, color: "#DCCBFF", top: "33%", right: "4%", anim: "animate-doodle-float", size: "w-6 h-6", opacity: "opacity-30 md:opacity-40", hideMobile: false },
    { Component: KeyboardDoodle, color: "#30243D", top: "37%", left: "5%", anim: "animate-doodle-alt", size: "w-7 h-5", opacity: "opacity-25 md:opacity-35", hideMobile: true },
    { Component: SparkleDoodle, color: "#F7B8CC", top: "41%", right: "6%", anim: "animate-sparkle", size: "w-4 h-4", opacity: "opacity-35 md:opacity-45", hideMobile: false },
    { Component: AiBracketsDoodle, color: "#30243D", top: "45%", left: "4%", anim: "animate-doodle-float", size: "w-8 h-6", opacity: "opacity-25 md:opacity-35", hideMobile: true },

    // --- 04. Featured Projects & Quests (48% - 63%) ---
    { Component: ComputerDoodle, color: "#BCE8D5", top: "49%", right: "5%", anim: "animate-doodle-alt", size: "w-6 h-6", opacity: "opacity-30 md:opacity-40", hideMobile: true },
    { Component: BinaryDoodle, color: "#30243D", code: "0101", top: "53%", left: "3%", anim: "animate-doodle-float", size: "w-10 h-5", opacity: "opacity-25 md:opacity-30", hideMobile: false },
    { Component: LaptopDoodle, color: "#30243D", top: "58%", right: "4%", anim: "animate-doodle-fade", size: "w-6 h-6", opacity: "opacity-25 md:opacity-35", hideMobile: false },
    { Component: DatabaseDoodle, color: "#DCCBFF", top: "62%", left: "4%", anim: "animate-doodle-alt", size: "w-6 h-6", opacity: "opacity-30 md:opacity-40", hideMobile: true },

    // --- 05. Verified Achievements & Badges (65% - 78%) ---
    { Component: StarDoodle, color: "#FFE49B", top: "67%", right: "5%", anim: "animate-sparkle", size: "w-5 h-5", opacity: "opacity-35 md:opacity-45", hideMobile: false },
    { Component: BrainDoodle, color: "#F7B8CC", top: "71%", left: "4%", anim: "animate-doodle-float", size: "w-6 h-6", opacity: "opacity-30 md:opacity-40", hideMobile: true },
    { Component: CodeDoodle, color: "#30243D", top: "75%", right: "4%", anim: "animate-doodle-alt", size: "w-6 h-6", opacity: "opacity-25 md:opacity-35", hideMobile: true },

    // --- 06. Developer Roadmap Journey (80% - 89%) ---
    { Component: CursorDoodle, color: "#30243D", top: "80%", left: "4%", anim: "animate-doodle-float", size: "w-5 h-5", opacity: "opacity-25 md:opacity-35", hideMobile: false },
    { Component: CloudDoodle, color: "#DCCBFF", top: "84%", right: "4%", anim: "animate-doodle-fade", size: "w-7 h-6", opacity: "opacity-30 md:opacity-40", hideMobile: true },
    { Component: CurlyBracesDoodle, color: "#BCE8D5", top: "88%", left: "3%", anim: "animate-doodle-alt", size: "w-6 h-6", opacity: "opacity-30 md:opacity-40", hideMobile: true },

    // --- 07. Contact & Footer Area (91% - 98%) ---
    { Component: SparkleDoodle, color: "#F7B8CC", top: "92%", right: "5%", anim: "animate-sparkle", size: "w-5 h-5", opacity: "opacity-35 md:opacity-45", hideMobile: false },
    { Component: KeyboardDoodle, color: "#30243D", top: "95%", left: "4%", anim: "animate-doodle-float", size: "w-7 h-5", opacity: "opacity-25 md:opacity-35", hideMobile: true },
    { Component: StarDoodle, color: "#FFE49B", top: "97%", right: "6%", anim: "animate-sparkle", size: "w-5 h-5", opacity: "opacity-30 md:opacity-40", hideMobile: false },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {doodleItems.map((item, index) => {
        const { Component, color, anim, size, opacity, hideMobile, code, ...position } = item;
        return (
          <div
            key={index}
            style={position}
            className={`absolute ${anim} ${opacity} transition-transform duration-700 ${hideMobile ? 'hidden md:block' : 'block'}`}
          >
            <Component className={size} color={color} code={code} />
          </div>
        );
      })}
    </div>
  );
}
