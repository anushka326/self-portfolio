import { useState, useEffect } from 'react';

/**
 * Letter-by-letter typewriter hook with hold delay, deletion loop,
 * single-timer cleanup, and prefers-reduced-motion support.
 */
export default function useTypewriter(
  words,
  { typeSpeed = 110, deleteSpeed = 55, hold = 1800 } = {}
) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setPrefersReducedMotion(event.matches);

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !words?.length) return undefined;

    const currentWord = words[wordIndex % words.length];
    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = hold;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentWord.length) {
          setCharIndex((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else if (charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [words, wordIndex, charIndex, isDeleting, typeSpeed, deleteSpeed, hold, prefersReducedMotion]);

  if (!words?.length) return '';
  if (prefersReducedMotion) return words[0];

  const currentWord = words[wordIndex % words.length];
  return currentWord.slice(0, charIndex);
}
