import React from 'react';

/**
 * Hand-drawn technical doodles & illustrations
 * Designed specifically for "The Developer's Playground"
 */

export const CodeDoodle = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 14L6 24L16 34" />
    <path d="M32 14L42 24L32 34" />
    <path d="M28 8L20 40" strokeDasharray="1 1" />
  </svg>
);

export const AiBracketsDoodle = ({ className = "w-8 h-8", color = "currentColor" }) => (
  <svg viewBox="0 0 64 40" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14 6C10 6 8 10 8 16C8 20 6 20 4 20C6 20 8 20 8 24C8 30 10 34 14 34" />
    <path d="M50 6C54 6 56 10 56 16C56 20 58 20 60 20C58 20 56 20 56 24C56 30 54 34 50 34" />
    <text x="32" y="25" textAnchor="middle" fill={color} stroke="none" fontFamily="'JetBrains Mono', monospace" fontSize="13" fontWeight="bold">AI</text>
  </svg>
);

export const LaptopDoodle = ({ className = "w-7 h-7", color = "currentColor" }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="8" y="10" width="32" height="20" rx="3" />
    <path d="M4 36H44C44 36 42 32 38 32H10C6 32 4 36 4 36Z" />
    <path d="M14 18H22" />
    <path d="M14 22H30" />
    <circle cx="24" cy="20" r="1.5" fill={color} />
  </svg>
);

export const LightbulbDoodle = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 18C16 13.5817 19.5817 10 24 10C28.4183 10 32 13.5817 32 18C32 21.2 30 24 28 26V30H20V26C18 24 16 21.2 16 18Z" />
    <path d="M21 34H27" />
    <path d="M22 38H26" />
    <path d="M24 4V6" />
    <path d="M12 8L14 10" />
    <path d="M36 8L34 10" />
    <path d="M8 20H10" />
    <path d="M38 20H40" />
  </svg>
);

export const BrainDoodle = ({ className = "w-7 h-7", color = "currentColor" }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M24 10V38" strokeDasharray="2 2" />
    <path d="M24 12C20 10 14 12 12 16C10 20 11 25 10 28C9 32 12 36 16 36C19 36 21 34 24 36" />
    <path d="M24 12C28 10 34 12 36 16C38 20 37 25 38 28C39 32 36 36 32 36C29 36 27 34 24 36" />
    <circle cx="17" cy="20" r="1.5" fill={color} />
    <circle cx="31" cy="20" r="1.5" fill={color} />
    <path d="M17 21L21 26" />
    <path d="M31 21L27 26" />
  </svg>
);

export const CoffeeDoodle = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M10 16H34V32C34 35.3137 31.3137 38 28 38H16C12.6863 38 10 35.3137 10 32V16Z" />
    <path d="M34 20H38C40.2091 20 42 21.7909 42 24C42 26.2091 40.2091 28 38 28H34" />
    <path d="M8 42H36" />
    {/* Steam with heart */}
    <path d="M18 12C18 9 20 8 20 6" />
    <path d="M26 12C26 9 24 8 24 6" />
    <path d="M22 6C22 5 21 4 20 4C19 4 18.5 4.7 20 6C21.5 7.3 22 8 22 8C22 8 22.5 7.3 24 6C25.5 4.7 25 4 24 4C23 4 22 5 22 6Z" fill={color} stroke="none" />
  </svg>
);

export const DatabaseDoodle = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <ellipse cx="24" cy="12" rx="14" ry="5" />
    <path d="M10 12V24C10 26.7614 16.268 29 24 29C31.732 29 38 26.7614 38 24V12" />
    <path d="M10 24V36C10 38.7614 16.268 41 24 41C31.732 41 38 38.7614 38 36V24" />
  </svg>
);

export const GitDoodle = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="16" cy="14" r="4" />
    <circle cx="16" cy="34" r="4" />
    <circle cx="32" cy="20" r="4" />
    <path d="M16 18V30" />
    <path d="M16 26C20 26 26 24 30 22" />
  </svg>
);

export const StarDoodle = ({ className = "w-5 h-5", color = "currentColor" }) => (
  <svg viewBox="0 0 40 40" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 4L23.5 15.5L35 16L26 23.5L29 35L20 28L11 35L14 23.5L5 16L16.5 15.5L20 4Z" />
  </svg>
);

export const SparkleDoodle = ({ className = "w-4 h-4", color = "currentColor" }) => (
  <svg viewBox="0 0 32 32" fill={color} className={className}>
    <path d="M16 0C16 8.83656 23.1634 16 32 16C23.1634 16 16 23.1634 16 32C16 23.1634 8.83656 16 0 16C8.83656 16 16 8.83656 16 0Z" />
  </svg>
);

export const BinaryDoodle = ({ className = "w-10 h-6", color = "currentColor", code = "0101" }) => (
  <svg viewBox="0 0 64 32" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <text x="32" y="22" textAnchor="middle" fill={color} stroke="none" fontFamily="'JetBrains Mono', monospace" fontSize="14" fontWeight="bold">{code}</text>
  </svg>
);

export const CurlyBracesDoodle = ({ className = "w-7 h-7", color = "currentColor" }) => (
  <svg viewBox="0 0 48 36" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 6C12 6 10 9 10 14C10 16 8 18 5 18C8 18 10 20 10 22C10 27 12 30 16 30" />
    <path d="M32 6C36 6 38 9 38 14C38 16 40 18 43 18C40 18 38 20 38 22C38 27 36 30 32 30" />
    <circle cx="24" cy="18" r="1.5" fill={color} stroke="none" />
  </svg>
);

export const ComputerDoodle = ({ className = "w-7 h-7", color = "currentColor" }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="6" y="8" width="36" height="24" rx="3" />
    <line x1="12" y1="15" x2="22" y2="15" strokeWidth="2" />
    <line x1="12" y1="20" x2="30" y2="20" strokeWidth="2" />
    <circle cx="34" cy="15" r="1.5" fill={color} stroke="none" />
    <path d="M24 32V38" strokeWidth="2.5" />
    <path d="M16 38H32" strokeWidth="2.5" />
  </svg>
);

export const NeuralNetDoodle = ({ className = "w-7 h-7", color = "currentColor" }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="12" y1="14" x2="24" y2="24" strokeDasharray="2 2" />
    <line x1="12" y1="34" x2="24" y2="24" strokeDasharray="2 2" />
    <line x1="24" y1="24" x2="36" y2="14" strokeDasharray="2 2" />
    <line x1="24" y1="24" x2="36" y2="34" strokeDasharray="2 2" />
    <circle cx="12" cy="14" r="3" fill={color} fillOpacity="0.2" />
    <circle cx="12" cy="34" r="3" fill={color} fillOpacity="0.2" />
    <circle cx="24" cy="24" r="3.5" fill={color} fillOpacity="0.3" />
    <circle cx="36" cy="14" r="3" fill={color} fillOpacity="0.2" />
    <circle cx="36" cy="34" r="3" fill={color} fillOpacity="0.2" />
  </svg>
);

export const CloudDoodle = ({ className = "w-7 h-7", color = "currentColor" }) => (
  <svg viewBox="0 0 48 36" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 24H36C40 24 43 21 43 17.5C43 14 40 12 36.5 12C35.5 8 31.5 6 26.5 6C21 6 17 9.5 16 13C12.5 13.5 9 16 9 19.5C9 22.5 10.5 24 12 24Z" />
    <line x1="18" y1="28" x2="17" y2="30" strokeWidth="2" />
    <line x1="26" y1="28" x2="25" y2="31" strokeWidth="2" />
    <line x1="34" y1="28" x2="33" y2="30" strokeWidth="2" />
  </svg>
);

export const CursorDoodle = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg viewBox="0 0 36 36" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M8 6L14 27L18 20L25 24L28 19L21 16L27 12L8 6Z" />
    <line x1="28" y1="7" x2="31" y2="5" strokeWidth="2" />
    <line x1="29" y1="12" x2="32" y2="13" strokeWidth="2" />
  </svg>
);

export const KeyboardDoodle = ({ className = "w-8 h-6", color = "currentColor" }) => (
  <svg viewBox="0 0 48 32" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="4" y="6" width="40" height="20" rx="3" />
    <line x1="9" y1="11" x2="13" y2="11" strokeWidth="2" />
    <line x1="17" y1="11" x2="21" y2="11" strokeWidth="2" />
    <line x1="25" y1="11" x2="29" y2="11" strokeWidth="2" />
    <line x1="33" y1="11" x2="39" y2="11" strokeWidth="2" />
    <line x1="9" y1="16" x2="14" y2="16" strokeWidth="2" />
    <line x1="18" y1="16" x2="22" y2="16" strokeWidth="2" />
    <line x1="26" y1="16" x2="30" y2="16" strokeWidth="2" />
    <line x1="34" y1="16" x2="39" y2="16" strokeWidth="2" />
    <line x1="14" y1="21" x2="32" y2="21" strokeWidth="2.5" />
  </svg>
);

export const NotebookDoodle = ({ className = "w-6 h-6", color = "currentColor" }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="12" y="8" width="26" height="34" rx="2" />
    <path d="M10 14H14" strokeWidth="3" />
    <path d="M10 22H14" strokeWidth="3" />
    <path d="M10 30H14" strokeWidth="3" />
    <path d="M18 16H32" />
    <path d="M18 22H32" />
    <path d="M18 28H28" />
  </svg>
);

export const FlowerDoodle = ({ className = "w-7 h-7", color = "#F7B8CC" }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className}>
    {/* 5 Petals */}
    <circle cx="24" cy="14" r="8" fill={color} opacity="0.9" />
    <circle cx="34" cy="21" r="8" fill={color} opacity="0.9" />
    <circle cx="30" cy="33" r="8" fill={color} opacity="0.9" />
    <circle cx="18" cy="33" r="8" fill={color} opacity="0.9" />
    <circle cx="14" cy="21" r="8" fill={color} opacity="0.9" />
    {/* Center */}
    <circle cx="24" cy="24" r="6" fill="#FFE49B" stroke="#30243D" strokeWidth="1.5" />
  </svg>
);

export const GithubIcon = ({ className = "w-4 h-4", color = "currentColor" }) => (
  <svg viewBox="0 0 24 24" fill={color} className={className}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export const LinkedinIcon = ({ className = "w-4 h-4", color = "currentColor" }) => (
  <svg viewBox="0 0 24 24" fill={color} className={className}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

export const LeetCodeIcon = ({ className = "w-4 h-4", color = "currentColor" }) => (
  <svg viewBox="0 0 24 24" fill={color} className={className}>
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.247 2.198 5.864 2.178 8.082-.045l3.666-3.666a1.378 1.378 0 0 0-1.95-1.95l-3.667 3.667a3.02 3.02 0 0 1-4.244.025l-4.277-4.193a3.256 3.256 0 0 1-.718-1.025 3.398 3.398 0 0 1-.035-1.307 3.064 3.064 0 0 1 .684-1.185l3.854-4.126 5.406-5.788A1.374 1.374 0 0 0 13.483 0zm2.75 8.75a1.378 1.378 0 0 0-1.378 1.378v3.667a1.378 1.378 0 0 0 2.756 0v-3.667a1.378 1.378 0 0 0-1.378-1.378z" />
  </svg>
);
