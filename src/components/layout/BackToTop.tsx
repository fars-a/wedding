import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleClick}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Back to top"
          className="fixed right-4 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A059]/60 bg-[#FFFDF9]/95 text-[#9E7B3B] shadow-[0_10px_28px_-8px_rgba(92,69,58,0.22)] backdrop-blur-md transition hover:bg-[#FAF1E4] sm:right-6 sm:bottom-6"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
