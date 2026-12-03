import confetti from 'canvas-confetti';

/**
 * Fires a playful pastel confetti burst anchored to the center of `element`.
 */
export default function triggerConfetti(element) {
  if (!element || typeof window === 'undefined') return;

  const rect = element.getBoundingClientRect();
  const x = (rect.left + rect.width / 2) / window.innerWidth;
  const y = (rect.top + rect.height / 2) / window.innerHeight;

  confetti({
    particleCount: 35,
    spread: 60,
    origin: { x, y },
    colors: ['#FFE49B', '#DCCBFF', '#F7B8CC', '#BCE8D5', '#30243D'],
    disableForReducedMotion: true,
  });
}
