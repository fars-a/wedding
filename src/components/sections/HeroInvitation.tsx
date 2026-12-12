import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { IslamicArchFrame } from '../decor/IslamicArchFrame';
import { FloralDivider, WatercolorFloralCorner } from '../decor/WatercolorFloral';

export const HeroInvitation: React.FC = () => {
  return (
    <section
      id="invitation"
      className="relative z-10 px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24"
    >
      <div className="mx-auto max-w-4xl">
        <IslamicArchFrame>
          {/* Decorative Watercolor Florals */}
          <WatercolorFloralCorner
            position="top-left"
            className="absolute top-6 left-2 h-28 w-28 opacity-65 sm:top-10 sm:left-6 sm:h-40 sm:w-40"
          />
          <WatercolorFloralCorner
            position="top-right"
            className="absolute top-6 right-2 h-28 w-28 opacity-65 sm:top-10 sm:right-6 sm:h-40 sm:w-40"
          />
          <WatercolorFloralCorner
            position="bottom-left"
            className="absolute bottom-2 left-2 h-24 w-24 opacity-55 sm:h-32 sm:w-32"
          />
          <WatercolorFloralCorner
            position="bottom-right"
            className="absolute right-2 bottom-2 h-24 w-24 opacity-55 sm:h-32 sm:w-32"
          />

          <div className="relative z-10 mx-auto max-w-2xl text-center">
            {/* Arabic Bismillah */}
            <motion.p
              lang="ar"
              dir="rtl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="font-arabic text-3xl text-[#9E7B3B] sm:text-4xl md:text-[2.6rem]"
            >
              {weddingConfig.bismillah}
            </motion.p>

            {/* Opening Phrase */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-3 text-xs font-semibold tracking-[0.26em] text-[#5C715F] uppercase sm:text-sm"
            >
              {weddingConfig.openingPhrase}
            </motion.p>

            {/* Host Family Intro from Card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-5 space-y-0.5"
            >
              <p className="text-xs font-semibold tracking-[0.18em] text-[#3B2F2F] uppercase sm:text-sm">
                {weddingConfig.hostIntroLine}
              </p>
              <p className="text-xs text-[#6E5D5B] sm:text-sm">
                {weddingConfig.hostResidence}
              </p>
            </motion.div>

            {/* Required Invitation Lead */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25 }}
              className="mx-auto mt-4 max-w-xl font-serif-luxury text-xl leading-relaxed italic text-[#5C4947] sm:text-2xl"
            >
              {weddingConfig.invitationLead}
            </motion.p>

            <FloralDivider />

            {/* Bride Name & Parents */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
            >
              <h1 className="font-serif-luxury text-4xl font-semibold tracking-wide text-[#3B2F2F] sm:text-6xl">
                <span className="gold-shimmer-text">
                  {weddingConfig.bride.fullName}
                </span>
              </h1>
              <p className="mt-2 text-xs font-medium tracking-wider text-[#6E5D5B] uppercase sm:text-sm">
                {weddingConfig.bride.title}
              </p>
              <p className="mt-0.5 text-xs text-[#8C7A76]">
                {weddingConfig.bride.parents}
              </p>
            </motion.div>

            {/* Connector */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.48 }}
              className="my-5 flex items-center justify-center gap-3"
            >
              <span className="h-px w-10 bg-[#C5A059]/45" />
              <span className="font-serif-luxury text-2xl italic text-[#C98690]">
                with
              </span>
              <span className="h-px w-10 bg-[#C5A059]/45" />
            </motion.div>

            {/* Groom Name & Parents */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
            >
              <p className="font-serif-luxury text-4xl font-semibold tracking-wide text-[#3B2F2F] sm:text-6xl">
                <span className="gold-shimmer-text">
                  {weddingConfig.groom.fullName}
                </span>
              </p>
              <p className="mt-2 text-xs font-medium tracking-wider text-[#6E5D5B] uppercase sm:text-sm">
                {weddingConfig.groom.title}
              </p>
              <p className="mt-0.5 text-xs text-[#8C7A76]">
                {weddingConfig.groom.parents}
              </p>
            </motion.div>

            <FloralDivider />

            {/* Wedding Date, Day/Time & Venue Details */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mx-auto grid max-w-xl grid-cols-1 gap-3 rounded-2xl border border-[#C5A059]/35 bg-[#FFFDF9]/85 p-5 shadow-sm sm:grid-cols-3 sm:gap-4"
            >
              <div className="flex flex-col items-center px-2 py-1">
                <Calendar className="mb-1.5 h-4 w-4 text-[#C5A059]" />
                <span className="text-[11px] font-semibold tracking-widest text-[#9E7B3B] uppercase">
                  Date
                </span>
                <span className="mt-1 font-serif-luxury text-lg font-semibold text-[#3B2F2F]">
                  {weddingConfig.ceremony.displayDate}
                </span>
                <span className="text-xs text-[#6E5D5B]">
                  {weddingConfig.ceremony.hijriDate}
                </span>
              </div>

              <div className="flex flex-col items-center border-y border-[#C5A059]/20 px-2 py-3 sm:border-x sm:border-y-0 sm:py-1">
                <Clock className="mb-1.5 h-4 w-4 text-[#C5A059]" />
                <span className="text-[11px] font-semibold tracking-widest text-[#9E7B3B] uppercase">
                  Day &amp; Time
                </span>
                <span className="mt-1 font-serif-luxury text-lg font-semibold text-[#3B2F2F]">
                  {weddingConfig.ceremony.dayName}
                </span>
                <span className="text-xs text-[#6E5D5B]">
                  {weddingConfig.ceremony.timeOnly}
                </span>
              </div>

              <div className="flex flex-col items-center px-2 py-1">
                <MapPin className="mb-1.5 h-4 w-4 text-[#C5A059]" />
                <span className="text-[11px] font-semibold tracking-widest text-[#9E7B3B] uppercase">
                  Venue
                </span>
                <span className="mt-1 font-serif-luxury text-base leading-snug font-semibold text-[#3B2F2F]">
                  {weddingConfig.ceremony.venueName}
                </span>
                <span className="text-xs text-[#6E5D5B]">
                  {weddingConfig.ceremony.venueShort}
                </span>
              </div>
            </motion.div>

            {/* Sharing Happiness & Contact Numbers from Card */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.78, duration: 0.6 }}
              className="mt-5 space-y-1 text-center"
            >
              <p className="font-serif-luxury text-base italic text-[#6E5D5B]">
                Sharing happiness: {weddingConfig.sharingHappiness}
              </p>
              <p className="text-xs text-[#6E5D5B]">
                Ph:{' '}
                {weddingConfig.contactNumbers.map((num, i) => (
                  <React.Fragment key={num}>
                    {i > 0 && ', '}
                    <a
                      href={`tel:+91${num}`}
                      className="font-medium text-[#9E7B3B] underline-offset-2 hover:underline"
                    >
                      {num}
                    </a>
                  </React.Fragment>
                ))}
              </p>
            </motion.div>

            {/* Primary CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.6 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href="#events"
                className="rounded-full bg-gradient-to-r from-[#B88F46] via-[#C5A059] to-[#B88F46] px-7 py-3 text-xs font-semibold tracking-[0.18em] text-[#FFFDF9] uppercase shadow-md transition hover:brightness-105"
              >
                Explore Events
              </a>
              <a
                href="#venue"
                className="rounded-full border border-[#C5A059]/60 bg-[#FFFDF9] px-7 py-3 text-xs font-semibold tracking-[0.18em] text-[#5C4947] uppercase transition hover:bg-[#F2D7D9]/35"
              >
                View Venue
              </a>
            </motion.div>
          </div>
        </IslamicArchFrame>
      </div>
    </section>
  );
};
