import React from 'react';

export const WatercolorFloralCorner: React.FC<{
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}> = ({ position, className = '' }) => {
  const transforms: Record<typeof position, string> = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 220"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: transforms[position] }}
    >
      <defs>
        <radialGradient id="wc-rose-1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C98690" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#E8B4BC" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#F2D7D9" stopOpacity="0.2" />
        </radialGradient>
        <radialGradient id="wc-rose-2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D8A1A8" stopOpacity="0.85" />
          <stop offset="70%" stopColor="#F2D7D9" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FAF7F2" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sage green watercolor leaves */}
      <ellipse
        cx="95"
        cy="34"
        rx="34"
        ry="12"
        transform="rotate(-14 95 34)"
        fill="#9CAF9E"
        opacity="0.65"
      />
      <ellipse
        cx="132"
        cy="48"
        rx="28"
        ry="10"
        transform="rotate(18 132 48)"
        fill="#7C927F"
        opacity="0.5"
      />
      <ellipse
        cx="34"
        cy="98"
        rx="12"
        ry="34"
        transform="rotate(-18 34 98)"
        fill="#9CAF9E"
        opacity="0.62"
      />
      <ellipse
        cx="46"
        cy="140"
        rx="10"
        ry="26"
        transform="rotate(15 46 140)"
        fill="#7C927F"
        opacity="0.48"
      />

      {/* Champagne gold delicate botanical stems */}
      <path
        d="M22 22 Q90 25 162 56 M22 22 Q28 96 58 164"
        stroke="#C5A059"
        strokeWidth="1.2"
        opacity="0.6"
        strokeLinecap="round"
      />
      <circle cx="164" cy="57" r="3" fill="#D4AF37" opacity="0.7" />
      <circle cx="59" cy="166" r="3" fill="#D4AF37" opacity="0.7" />

      {/* Main Blush & Dusty Rose Blooms */}
      <circle cx="54" cy="52" r="34" fill="url(#wc-rose-1)" />
      <circle cx="54" cy="52" r="19" fill="#C98690" opacity="0.55" />
      <path
        d="M42 46 Q54 34 66 46 Q68 62 54 64 Q40 62 42 46 Z"
        fill="#FFFDF9"
        opacity="0.35"
      />
      <circle cx="96" cy="40" r="22" fill="url(#wc-rose-2)" />
      <circle cx="38" cy="96" r="21" fill="url(#wc-rose-2)" />
      <circle cx="80" cy="76" r="12" fill="#F2D7D9" opacity="0.85" />
      <circle cx="122" cy="30" r="9" fill="#FFFDF9" opacity="0.85" />
      <circle cx="28" cy="126" r="8" fill="#FFFDF9" opacity="0.85" />
    </svg>
  );
};

export const FloralDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`my-8 flex items-center justify-center gap-4 ${className}`}
    >
      <div className="h-px w-16 bg-gradient-to-r from-transparent via-[#C5A059]/60 to-[#C5A059] sm:w-28" />
      <svg width="78" height="30" viewBox="0 0 78 30" fill="none">
        <ellipse
          cx="18"
          cy="15"
          rx="11"
          ry="4.5"
          transform="rotate(-15 18 15)"
          fill="#9CAF9E"
          opacity="0.7"
        />
        <ellipse
          cx="60"
          cy="15"
          rx="11"
          ry="4.5"
          transform="rotate(15 60 15)"
          fill="#9CAF9E"
          opacity="0.7"
        />
        <circle cx="39" cy="15" r="9" fill="#E8B4BC" />
        <circle cx="39" cy="15" r="4.5" fill="#C98690" />
        <circle cx="27" cy="15" r="5" fill="#F2D7D9" />
        <circle cx="51" cy="15" r="5" fill="#F2D7D9" />
        <circle cx="39" cy="15" r="1.8" fill="#FFFDF9" />
      </svg>
      <div className="h-px w-16 bg-gradient-to-l from-transparent via-[#C5A059]/60 to-[#C5A059] sm:w-28" />
    </div>
  );
};
