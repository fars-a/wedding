import React from 'react';
import { motion } from 'framer-motion';

interface IslamicArchFrameProps {
  children: React.ReactNode;
  className?: string;
}

export const IslamicArchFrame: React.FC<IslamicArchFrameProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`relative mx-auto w-full ${className}`}>
      {/* Outer scalloped Mughal-Malabar arch glow */}
      <div className="relative rounded-t-[260px] rounded-b-3xl border border-[#C5A059]/45 bg-gradient-to-b from-[#FFFDF9]/95 via-[#FAF5EE]/95 to-[#F6EDE2]/95 p-3 shadow-[0_25px_70px_-20px_rgba(92,69,58,0.16)] sm:p-5">
        {/* Inner fine gold hairline arch */}
        <div className="relative rounded-t-[246px] rounded-b-2xl border border-[#C5A059]/35 px-5 pt-14 pb-12 sm:px-10 sm:pt-18 sm:pb-16">
          {/* Top Arch Finial Crest */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2"
          >
            <svg width="72" height="40" viewBox="0 0 72 40" fill="none">
              <path
                d="M36 2 C39 10 47 16 58 20 C47 22 40 28 36 37 C32 28 25 22 14 20 C25 16 33 10 36 2 Z"
                fill="#FAF7F2"
                stroke="#C5A059"
                strokeWidth="1.5"
              />
              <circle cx="36" cy="20" r="4.5" fill="#D4AF37" />
              <circle cx="14" cy="20" r="2.2" fill="#C5A059" />
              <circle cx="58" cy="20" r="2.2" fill="#C5A059" />
            </svg>
          </motion.div>

          {/* Subtle corner ornaments */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-8 w-8 text-[#C5A059]/45"
            viewBox="0 0 40 40"
            fill="none"
          >
            <path d="M4 12 V36 H28" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="10" cy="30" r="2.5" fill="currentColor" />
          </svg>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 h-8 w-8 text-[#C5A059]/45"
            viewBox="0 0 40 40"
            fill="none"
          >
            <path d="M36 12 V36 H12" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="30" cy="30" r="2.5" fill="currentColor" />
          </svg>

          {children}
        </div>
      </div>
    </div>
  );
};
