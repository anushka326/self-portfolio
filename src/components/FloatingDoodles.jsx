import React from 'react';
import { 
  CodeDoodle, 
  AiBracketsDoodle, 
  LaptopDoodle, 
  LightbulbDoodle, 
  BrainDoodle, 
  CoffeeDoodle, 
  DatabaseDoodle, 
  GitDoodle, 
  StarDoodle, 
  SparkleDoodle, 
  BinaryDoodle, 
  NotebookDoodle, 
  FlowerDoodle 
} from './DoodleIcons';

/**
 * Floating decorative technical doodles scattered softly in the background.
 * Fully pointer-events-none to prevent blocking any user clicks.
 */
export default function FloatingDoodles() {
  const doodleItems = [
    // Top Hero area
    { Component: CodeDoodle, color: "#30243D", top: "8%", left: "4%", anim: "animate-float", size: "w-8 h-8", opacity: "opacity-40" },
    { Component: StarDoodle, color: "#FFE49B", top: "12%", left: "20%", anim: "animate-sparkle", size: "w-6 h-6", opacity: "opacity-60" },
    { Component: AiBracketsDoodle, color: "#30243D", top: "15%", right: "8%", anim: "animate-float-slow", size: "w-10 h-10", opacity: "opacity-50" },
    { Component: SparkleDoodle, color: "#F7B8CC", top: "22%", right: "18%", anim: "animate-sparkle", size: "w-5 h-5", opacity: "opacity-70" },
    { Component: LightbulbDoodle, color: "#FFE49B", top: "28%", left: "6%", anim: "animate-float", size: "w-7 h-7", opacity: "opacity-55" },

    // Middle Sections (About & Skills)
    { Component: BrainDoodle, color: "#DCCBFF", top: "36%", right: "5%", anim: "animate-float-slow", size: "w-8 h-8", opacity: "opacity-50" },
    { Component: BinaryDoodle, color: "#30243D", top: "42%", left: "5%", anim: "animate-float", size: "w-12 h-6", opacity: "opacity-35" },
    { Component: CoffeeDoodle, color: "#F7B8CC", top: "48%", right: "12%", anim: "animate-float", size: "w-8 h-8", opacity: "opacity-50" },
    { Component: FlowerDoodle, color: "#F7B8CC", top: "54%", left: "3%", anim: "animate-wiggle", size: "w-7 h-7", opacity: "opacity-60" },

    // Lower Sections (Projects & Quests)
    { Component: LaptopDoodle, color: "#30243D", top: "62%", left: "6%", anim: "animate-float-slow", size: "w-8 h-8", opacity: "opacity-45" },
    { Component: GitDoodle, color: "#BCE8D5", top: "68%", right: "6%", anim: "animate-float", size: "w-8 h-8", opacity: "opacity-60" },
    { Component: DatabaseDoodle, color: "#DCCBFF", top: "74%", left: "4%", anim: "animate-float", size: "w-7 h-7", opacity: "opacity-50" },
    { Component: NotebookDoodle, color: "#FFE49B", top: "82%", right: "8%", anim: "animate-float-slow", size: "w-8 h-8", opacity: "opacity-55" },
    
    // Contact & Footer
    { Component: StarDoodle, color: "#F7B8CC", top: "90%", left: "10%", anim: "animate-sparkle", size: "w-7 h-7", opacity: "opacity-70" },
    { Component: SparkleDoodle, color: "#DCCBFF", top: "94%", right: "15%", anim: "animate-sparkle", size: "w-6 h-6", opacity: "opacity-70" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {doodleItems.map((item, index) => {
        const { Component, color, anim, size, opacity, ...position } = item;
        return (
          <div
            key={index}
            style={position}
            className={`absolute ${anim} ${opacity} transition-transform duration-700 hidden md:block`}
          >
            <Component className={size} color={color} />
          </div>
        );
      })}
    </div>
  );
}
