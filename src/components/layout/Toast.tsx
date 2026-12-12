import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Sparkles, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info';
}

export const Toast: React.FC<{
  toast: ToastMessage | null;
  onDismiss: () => void;
}> = ({ toast, onDismiss }) => {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed top-20 left-1/2 z-50 -translate-x-1/2 px-4"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#C5A059]/45 bg-[#FFFDF9]/95 px-4 py-2.5 text-sm font-medium text-[#3B2F2F] shadow-lg backdrop-blur-md"
          >
            {toast.tone === 'info' ? (
              <Sparkles className="h-4 w-4 shrink-0 text-[#C5A059]" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5C715F]" />
            )}
            <span>{toast.text}</span>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="ml-1 rounded-full p-0.5 text-[#6E5D5B] hover:bg-[#F2D7D9]/40 hover:text-[#3B2F2F]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
