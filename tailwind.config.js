/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8F0",
        lavender: {
          DEFAULT: "#DCCBFF",
          light: "#F0E8FF",
          dark: "#B899FC",
        },
        pink: {
          DEFAULT: "#F7B8CC",
          light: "#FCE5ED",
          dark: "#E88DA9",
        },
        plum: {
          DEFAULT: "#30243D",
          light: "#4A3A5E",
          dark: "#1E1627",
          muted: "#66547B",
        },
        mint: {
          DEFAULT: "#BCE8D5",
          light: "#E3F7EE",
          dark: "#89D3B5",
        },
        yellow: {
          DEFAULT: "#FFE49B",
          light: "#FFF3D1",
          dark: "#FAD066",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "'Outfit'", "system-ui", "sans-serif"],
        hand: ["'Caveat'", "'Gaegu'", "cursive"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        'playful': '4px 4px 0px 0px #30243D',
        'playful-lg': '6px 6px 0px 0px #30243D',
        'playful-sm': '2px 2px 0px 0px #30243D',
        'playful-hover': '2px 2px 0px 0px #30243D',
        'pastel-pink': '0 10px 25px -5px rgba(247, 184, 204, 0.4)',
        'pastel-lavender': '0 10px 25px -5px rgba(220, 203, 255, 0.4)',
        'pastel-mint': '0 10px 25px -5px rgba(188, 232, 213, 0.4)',
      },
      borderRadius: {
        'doodle': '255px 15px 225px 15px/15px 225px 15px 255px',
        'doodle-sm': '120px 8px 100px 8px/8px 100px 8px 120px',
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(2deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-16px) rotate(-3deg)" },
        },
        gentlePulse: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.03)" },
        },
        sparkle: {
          "0%, 100%": { opacity: "0.3", transform: "scale(0.8) rotate(0deg)" },
          "50%": { opacity: "1", transform: "scale(1.2) rotate(45deg)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "gentle-pulse": "gentlePulse 3s ease-in-out infinite",
        sparkle: "sparkle 2.5s ease-in-out infinite",
        wiggle: "wiggle 1.5s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
}
