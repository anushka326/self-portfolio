import { useEffect } from 'react';

/**
 * Observes `section[data-bg]` elements (including lazy-loaded sections)
 * and updates `--page-bg` on `:root` as each chapter enters the viewport center.
 */
export default function useChapterBackground() {
  useEffect(() => {
    const observed = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bgColor = entry.target.getAttribute('data-bg');
            if (bgColor) {
              document.documentElement.style.setProperty('--page-bg', bgColor);
            }
          }
        });
      },
      {
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0,
      }
    );

    const observeSections = () => {
      document.querySelectorAll('section[data-bg]').forEach((section) => {
        if (!observed.has(section)) {
          observed.add(section);
          observer.observe(section);
        }
      });
    };

    observeSections();
    const mutationObserver = new MutationObserver(observeSections);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}
