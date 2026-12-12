import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MailOpen, SkipForward, Sparkles } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { FloatingPetals } from '../decor/FloatingPetals';
import { WatercolorFloralCorner } from '../decor/WatercolorFloral';

interface OpeningEnvelopeProps {
  onComplete: () => void;
}

export const OpeningEnvelope: React.FC<OpeningEnvelopeProps> = ({
  onComplete,
}) => {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'fading'>('sealed');
  const prefersReducedMotion = useReducedMotion();

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }
    setStage('opening');
    window.setTimeout(() => {
      setStage('fading');
    }, 1550);
    window.setTimeout(() => {
      onComplete();
    }, 2150);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation envelope"
      initial={{ opacity: 1 }}
      animate={{ opacity: stage === 'fading' ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F7EFE6] to-[#F2E5DA] px-4 py-8"
    >
        <FloatingPetals count={18} showSparkles zIndexClass="z-0" />

        {/* Skip Animation Button */}
        <button
          type="button"
          onClick={onComplete}
          className="fixed top-5 right-5 z-30 inline-flex items-center gap-1.5 rounded-full border border-[#C5A059]/45 bg-[#FFFDF9]/90 px-4 py-2 text-xs font-medium tracking-wider text-[#6E5D5B] uppercase shadow-sm backdrop-blur-sm transition hover:border-[#C5A059] hover:text-[#3B2F2F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
        >
          <span>Skip Animation</span>
          <SkipForward className="h-3.5 w-3.5" />
        </button>

        {/* Subtle Islamic Arch Glow Behind Envelope */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-radial from-[#F2D7D9]/45 via-[#E5C787]/15 to-transparent blur-2xl"
        />

        {/* Bismillah Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{
            opacity: stage === 'opening' || stage === 'fading' ? 0.35 : 1,
            y: 0,
          }}
          transition={{ duration: 0.7 }}
          className="relative z-20 mb-6 text-center"
        >
          <p
            lang="ar"
            dir="rtl"
            className="font-arabic text-2xl text-[#9E7B3B] sm:text-3xl"
          >
            {weddingConfig.bismillah}
          </p>
          <p className="mt-1 text-xs font-medium tracking-[0.26em] text-[#6E5D5B] uppercase">
            You Are Cordially Invited
          </p>
        </motion.div>

        {/* Interactive 3D Floral Envelope */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-20 w-full max-w-[460px]"
          style={{ perspective: '1400px' }}
        >
          <div className="relative mx-auto h-[310px] w-full sm:h-[340px]">
            {/* Inner Invitation Card Sliding Up */}
            <motion.div
              initial={{ y: 12, opacity: 0.92 }}
              animate={
                stage === 'opening' || stage === 'fading'
                  ? { y: -125, scale: 1.03, opacity: 1 }
                  : { y: 12, scale: 1, opacity: 0.96 }
              }
              transition={{ duration: 1.05, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-4 top-3 bottom-4 z-10 flex flex-col items-center justify-center rounded-t-[140px] rounded-b-xl border border-[#C5A059]/60 bg-gradient-to-b from-[#FFFDF9] to-[#FAF2E7] p-6 text-center shadow-[0_14px_40px_rgba(92,69,58,0.16)]"
            >
              <div className="rounded-t-[125px] rounded-b-lg border border-[#C5A059]/35 px-4 py-6 w-full h-full flex flex-col items-center justify-center">
                <Sparkles className="mb-2 h-4 w-4 text-[#C5A059]" />
                <p className="text-[10px] tracking-[0.28em] text-[#9E7B3B] uppercase">
                  Nikah Invitation
                </p>
                <h2 className="mt-2 font-serif-luxury text-3xl font-semibold text-[#3B2F2F] sm:text-4xl">
                  {weddingConfig.bride.shortName}{' '}
                  <span className="font-normal text-[#C5A059]">&amp;</span>{' '}
                  {weddingConfig.groom.shortName}
                </h2>
                <p className="mt-2 text-xs tracking-widest text-[#6E5D5B] uppercase">
                  {weddingConfig.ceremony.displayDate} • Kochi
                </p>
              </div>
            </motion.div>

            {/* Envelope Back & Pocket */}
            <div className="relative z-20 h-full w-full overflow-hidden rounded-2xl border border-[#C5A059]/55 bg-gradient-to-br from-[#FFFDF9] via-[#FAF4EC] to-[#F4E9DC] shadow-[0_28px_60px_-15px_rgba(92,69,58,0.28)]">
              {/* Watercolor Floral Corners */}
              <WatercolorFloralCorner
                position="top-left"
                className="absolute -top-4 -left-4 h-28 w-28 opacity-75"
              />
              <WatercolorFloralCorner
                position="bottom-right"
                className="absolute -right-4 -bottom-4 h-32 w-32 opacity-80"
              />

              {/* Diagonal Envelope Fold Lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 460 340"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <path
                  d="M0 340 L230 165 L460 340 Z"
                  fill="#FBF6EE"
                  fillOpacity="0.92"
                  stroke="#C5A059"
                  strokeOpacity="0.4"
                  strokeWidth="1.2"
                />
                <path
                  d="M0 0 L230 185 L0 340 Z"
                  fill="#F7EFE3"
                  fillOpacity="0.6"
                  stroke="#C5A059"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
                <path
                  d="M460 0 L230 185 L460 340 Z"
                  fill="#F7EFE3"
                  fillOpacity="0.6"
                  stroke="#C5A059"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
              </svg>

              {/* Envelope Front Address Banner */}
              <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-8 text-center">
                <p className="font-serif-luxury text-lg italic text-[#6E5D5B]">
                  The Nikah Ceremony of
                </p>
                <p className="mt-0.5 font-serif-luxury text-2xl font-semibold tracking-wide text-[#3B2F2F] sm:text-3xl">
                  {weddingConfig.bride.shortName} &amp;{' '}
                  {weddingConfig.groom.shortName}
                </p>
              </div>
            </div>

            {/* 3D Animated Top Flap */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={
                stage === 'opening' || stage === 'fading'
                  ? { rotateX: -172, zIndex: 5 }
                  : { rotateX: 0, zIndex: 30 }
              }
              transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
              }}
              className="pointer-events-none absolute top-0 right-0 left-0 h-[185px]"
            >
              <svg
                viewBox="0 0 460 185"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_10px_18px_rgba(92,69,58,0.14)]"
              >
                <defs>
                  <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFFDF9" />
                    <stop offset="100%" stopColor="#F3E7D8" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 0 H448 C455 0 460 5 460 12 L230 180 L0 12 C0 5 5 0 12 0 Z"
                  fill="url(#flapGrad)"
                  stroke="#C5A059"
                  strokeOpacity="0.5"
                  strokeWidth="1.5"
                />
              </svg>
            </motion.div>

            {/* Embossed Floral Wax Seal */}
            <motion.button
              type="button"
              onClick={handleOpen}
              aria-label="Break wax seal and open wedding invitation"
              initial={{ scale: 1, opacity: 1 }}
              animate={
                stage === 'opening' || stage === 'fading'
                  ? { scale: 1.25, opacity: 0, y: -14 }
                  : { scale: [1, 1.04, 1], opacity: 1 }
              }
              transition={
                stage === 'sealed'
                  ? { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.45 }
              }
              className="group absolute top-[152px] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C5A059]/60"
            >
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#D8A1A8] via-[#B9727D] to-[#8F4E59] shadow-[0_10px_24px_rgba(120,62,72,0.42),inset_0_2px_6px_rgba(255,255,255,0.45)] ring-4 ring-[#C5A059]/45 transition-transform group-hover:scale-105">
                <div className="flex h-14 w-14 flex-col items-center justify-center rounded-full border border-[#F5E0B5]/70">
                  <span className="font-display-gold text-sm font-semibold tracking-wider text-[#FFF8EC]">
                    {weddingConfig.monogram}
                  </span>
                  <span className="text-[8px] tracking-[0.2em] text-[#F5E0B5] uppercase">
                    Nikah
                  </span>
                </div>
              </div>
            </motion.button>
          </div>
        </motion.div>

        {/* Interactive Open Invitation Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{
            opacity: stage === 'sealed' ? 1 : 0,
            y: stage === 'sealed' ? 0 : 10,
          }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="relative z-20 mt-9 flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={handleOpen}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#C5A059] bg-gradient-to-r from-[#B88F46] via-[#D4AF37] to-[#B88F46] px-8 py-3.5 text-sm font-semibold tracking-[0.16em] text-[#FFFDF9] uppercase shadow-[0_12px_30px_-8px_rgba(158,123,59,0.55)] transition hover:brightness-105 active:scale-[0.98] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C5A059]/50"
          >
            <MailOpen className="h-4 w-4" />
            <span>Open Invitation</span>
          </button>
          <p className="text-xs text-[#6E5D5B]">
            Tap the wax seal or button to unseal
          </p>
        </motion.div>
    </motion.div>
  );
};
