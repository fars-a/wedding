import React from 'react';

export const IslamicPatternBg: React.FC<{ className?: string; opacity?: number }> = ({
  className = '',
  opacity = 0.045,
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${className}`}
      style={{ opacity }}
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="islamic-girih-star"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <g fill="none" stroke="#9E7B3B" strokeWidth="0.9">
              {/* 8-pointed Islamic Star (Khatam) */}
              <rect x="26" y="26" width="68" height="68" />
              <rect
                x="26"
                y="26"
                width="68"
                height="68"
                transform="rotate(45 60 60)"
              />
              <circle cx="60" cy="60" r="18" />
              <circle cx="60" cy="60" r="46" strokeDasharray="3 4" />
              <path d="M60 0 L60 18 M60 102 L60 120 M0 60 L18 60 M102 60 L120 60" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamic-girih-star)" />
      </svg>
    </div>
  );
};
