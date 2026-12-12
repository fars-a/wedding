import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isComplete: false,
  };
}

const CountdownUnit: React.FC<{ value: number; label: string }> = ({
  value,
  label,
}) => {
  const padded = String(value).padStart(2, '0');

  return (
    <div className="ivory-card flex flex-col items-center justify-center rounded-2xl px-3 py-5 sm:px-6 sm:py-7">
      <div className="relative flex h-12 w-full items-center justify-center overflow-hidden sm:h-16">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={padded}
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
            className="font-serif-luxury text-4xl font-semibold tabular-nums text-[#3B2F2F] sm:text-5xl"
          >
            {padded}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#9E7B3B] uppercase">
        {label}
      </span>
    </div>
  );
};

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(weddingConfig.ceremony.isoDateTime)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingConfig.ceremony.isoDateTime));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative z-10 px-4 py-12 sm:px-6 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-4xl rounded-3xl border border-[#C5A059]/35 bg-gradient-to-b from-[#FFFDF9]/90 to-[#F6EDE2]/90 px-5 py-10 text-center shadow-[0_20px_50px_-20px_rgba(92,69,58,0.14)] sm:px-10 sm:py-12"
      >
        <p className="text-xs font-semibold tracking-[0.26em] text-[#5C715F] uppercase">
          Counting Down To The Nikah
        </p>
        <h2 className="mt-2 font-serif-luxury text-3xl font-semibold text-[#3B2F2F] sm:text-4xl">
          {weddingConfig.ceremony.displayDate}
        </h2>

        {timeLeft.isComplete ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mt-7 max-w-xl rounded-2xl border border-[#C5A059]/50 bg-[#FFFDF9] p-6"
          >
            <Sparkles className="mx-auto mb-2 h-6 w-6 text-[#C5A059]" />
            <p className="font-serif-luxury text-2xl font-semibold text-[#9E7B3B] sm:text-3xl">
              Nikah Mubarak! Alhamdulillah
            </p>
            <p className="mt-2 text-sm text-[#5C4947]">
              The blessed day has arrived! Thank you for joining our families in
              prayer, joy, and celebration.
            </p>
          </motion.div>
        ) : (
          <div
            aria-label="Countdown to the Nikah ceremony"
            className="mx-auto mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5"
          >
            <CountdownUnit value={timeLeft.days} label="Days" />
            <CountdownUnit value={timeLeft.hours} label="Hours" />
            <CountdownUnit value={timeLeft.minutes} label="Minutes" />
            <CountdownUnit value={timeLeft.seconds} label="Seconds" />
          </div>
        )}
      </motion.div>
    </section>
  );
};
