import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * Floating scroll-to-top button that automatically rides cleanly above the
 * footer top edge whenever the footer enters the viewport, guaranteeing it
 * never overlaps footer text, links, newsletter controls, or disclaimers.
 */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [bottomOffset, setBottomOffset] = useState(24);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const updatePosition = () => {
      setVisible(window.scrollY > 520);

      const footer = document.querySelector('footer');
      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        const overlap = window.innerHeight - footerRect.top;
        if (overlap > 0) {
          // Sit 16px cleanly above the footer's top border line
          setBottomOffset(Math.round(overlap + 16));
        } else {
          setBottomOffset(24);
        }
      } else {
        setBottomOffset(24);
      }
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition, { passive: true });
    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, []);

  const scrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollUp}
          aria-label="Scroll back to top"
          style={{ bottom: `${bottomOffset}px` }}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="fixed right-4 sm:right-8 z-40 w-12 h-12 rounded-full bg-[#171716]/95 backdrop-blur-md border border-[#D4B47B]/75 text-[#F1EBDD] shadow-[0_8px_24px_rgba(0,0,0,0.5)] hover:bg-[#B87549] hover:text-[#10100F] hover:border-[#B87549] transition-colors flex items-center justify-center cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
