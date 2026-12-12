import React from 'react';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { FloralDivider } from '../decor/WatercolorFloral';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-[#C5A059]/25 bg-gradient-to-b from-transparent to-[#F4E9DC]/70 px-4 pt-10 pb-20 text-center sm:px-6">
      <div className="mx-auto max-w-3xl">
        <FloralDivider className="!mt-0 !mb-6" />

        <p
          lang="ar"
          dir="rtl"
          className="font-arabic text-xl text-[#9E7B3B] sm:text-2xl"
        >
          بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
        </p>
        <p className="mx-auto mt-2 max-w-lg text-xs italic text-[#6E5D5B]">
          “May Allah bless you both, shower His blessings upon you, and unite
          you together in goodness.”
        </p>

        <div className="mt-6 font-serif-luxury text-2xl font-semibold text-[#3B2F2F]">
          {weddingConfig.bride.shortName}{' '}
          <span className="text-[#C5A059]">&amp;</span>{' '}
          {weddingConfig.groom.shortName}
        </div>
        <p className="mt-1 text-xs tracking-widest text-[#8C7A76] uppercase">
          {weddingConfig.ceremony.displayDate} • {weddingConfig.ceremony.venueShort}
        </p>

        <div className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-[#8C7A76]">
          <span>Sharing happiness:</span>
          <Heart className="h-3 w-3 fill-[#D8A1A8] text-[#D8A1A8]" />
          <span>{weddingConfig.sharingHappiness}</span>
        </div>
        <p className="mt-1.5 text-[11px] text-[#8C7A76]">
          Ph: {weddingConfig.contactNumbers.join(', ')}
        </p>
      </div>
    </footer>
  );
};
