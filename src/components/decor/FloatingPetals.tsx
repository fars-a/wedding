import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  sway: number;
  rotateStart: number;
  color: string;
}

interface Sparkle {
  id: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
  size: number;
}

const PETAL_COLORS = ['#F2D7D9', '#E8B4BC', '#D8A1A8', '#F6E5E6'];

export const FloatingPetals: React.FC<{
  count?: number;
  showSparkles?: boolean;
  zIndexClass?: string;
}> = ({ count = 14, showSparkles = true, zIndexClass = 'z-10' }) => {
  const prefersReducedMotion = useReducedMotion();

  const petals = useMemo<Petal[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: ((i * 37 + 11) % 96) + 2,
      delay: (i * 1.15) % 10,
      duration: 13 + (i % 6) * 2.4,
      size: 12 + (i % 4) * 4,
      sway: (i % 2 === 0 ? 1 : -1) * (24 + (i % 5) * 10),
      rotateStart: (i * 42) % 360,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
    }));
  }, [count]);

  const sparkles = useMemo<Sparkle[]>(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: (i * 29 + 7) % 94,
      top: (i * 43 + 9) % 92,
      delay: (i * 0.9) % 5,
      duration: 3.4 + (i % 3) * 1.1,
      size: 5 + (i % 3) * 2,
    }));
  }, []);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 overflow-hidden ${zIndexClass}`}
    >
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{
            y: -40,
            x: 0,
            opacity: 0,
            rotate: petal.rotateStart,
          }}
          animate={{
            y: ['0vh', '106vh'],
            x: [0, petal.sway, -petal.sway * 0.6, petal.sway * 0.4],
            opacity: [0, 0.72, 0.72, 0],
            rotate: [
              petal.rotateStart,
              petal.rotateStart + 140,
              petal.rotateStart + 280,
            ],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: `${petal.left}%`,
            top: '-24px',
          }}
        >
          <svg
            width={petal.size}
            height={petal.size * 1.25}
            viewBox="0 0 20 26"
            fill="none"
          >
            <path
              d="M10 1 C16 5 19 13 15 20 C12 24 8 24 5 20 C1 13 4 5 10 1 Z"
              fill={petal.color}
              opacity="0.85"
            />
            <path
              d="M10 4 C11 10 11 15 10 21"
              stroke="#C98690"
              strokeWidth="0.6"
              opacity="0.35"
            />
          </svg>
        </motion.div>
      ))}

      {showSparkles &&
        sparkles.map((s) => (
          <motion.div
            key={`sp-${s.id}`}
            initial={{ opacity: 0.1, scale: 0.7 }}
            animate={{
              opacity: [0.15, 0.75, 0.15],
              scale: [0.7, 1.15, 0.7],
            }}
            transition={{
              duration: s.duration,
              delay: s.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              left: `${s.left}%`,
              top: `${s.top}%`,
            }}
          >
            <svg width={s.size * 2} height={s.size * 2} viewBox="0 0 20 20" fill="none">
              <path
                d="M10 0 L11.8 8.2 L20 10 L11.8 11.8 L10 20 L8.2 11.8 L0 10 L8.2 8.2 Z"
                fill="#D4AF37"
                opacity="0.55"
              />
            </svg>
          </motion.div>
        ))}
    </div>
  );
};
