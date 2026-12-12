import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Heart, Sparkles, X } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { FloralDivider, WatercolorFloralCorner } from '../decor/WatercolorFloral';

export const CoupleSection: React.FC = () => {
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <section
      id="couple"
      className="relative z-10 scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#5C715F] uppercase">
            The Bride &amp; Groom
          </p>
          <h2 className="mt-2 font-serif-luxury text-3xl font-semibold text-[#3B2F2F] sm:text-5xl">
            Blessed Together
          </h2>
          <p className="mx-auto mt-3 max-w-lg font-serif-luxury text-lg italic text-[#6E5D5B]">
            {weddingConfig.couple.quote}{' '}
            <span className="not-italic text-xs tracking-wider text-[#9E7B3B] uppercase">
              — {weddingConfig.couple.quoteCitation}
            </span>
          </p>
        </motion.div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          {/* Couple Portrait inside Floral Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-md lg:col-span-6"
          >
            <div className="group relative overflow-hidden rounded-t-[200px] rounded-b-3xl border border-[#C5A059]/55 bg-[#FFFDF9] p-3 shadow-[0_24px_60px_-18px_rgba(92,69,58,0.2)]">
              <div className="relative overflow-hidden rounded-t-[188px] rounded-b-2xl border border-[#C5A059]/30 bg-[#FAF4EC]">
                <img
                  src={weddingConfig.couple.portraitSrc}
                  alt={weddingConfig.couple.portraitAlt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B2F2F]/15 via-transparent to-transparent"
                />
              </div>

              <WatercolorFloralCorner
                position="bottom-left"
                className="absolute -bottom-3 -left-3 h-28 w-28 opacity-90"
              />
              <WatercolorFloralCorner
                position="bottom-right"
                className="absolute -right-3 -bottom-3 h-28 w-28 opacity-90"
              />
            </div>
          </motion.div>

          {/* Couple Details & Interactive Our Story */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75 }}
            className="ivory-card relative rounded-3xl p-7 sm:p-10 lg:col-span-6"
          >
            <div className="space-y-6">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C98690] uppercase">
                  The Bride
                </span>
                <h3 className="mt-1 font-serif-luxury text-3xl font-semibold text-[#3B2F2F]">
                  {weddingConfig.bride.fullName}
                </h3>
                <p className="mt-1 text-sm text-[#6E5D5B]">
                  {weddingConfig.bride.title}
                </p>
                <p className="text-xs text-[#8C7A76]">
                  {weddingConfig.bride.hometown}
                </p>
              </div>

              <FloralDivider className="!my-4" />

              <div>
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#5C715F] uppercase">
                  The Groom
                </span>
                <h3 className="mt-1 font-serif-luxury text-3xl font-semibold text-[#3B2F2F]">
                  {weddingConfig.groom.fullName}
                </h3>
                <p className="mt-1 text-sm text-[#6E5D5B]">
                  {weddingConfig.groom.title}
                </p>
                <p className="text-xs text-[#8C7A76]">
                  {weddingConfig.groom.hometown}
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setStoryOpen((prev) => !prev)}
                  aria-expanded={storyOpen}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#C5A059] bg-[#FAF3E8] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#9E7B3B] uppercase shadow-sm transition hover:bg-[#F2D7D9]/45 hover:text-[#3B2F2F]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>{storyOpen ? 'Hide Our Story' : 'Our Story'}</span>
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {storyOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-6 rounded-2xl border border-[#C5A059]/35 bg-[#FFFDF9]/90 p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#9E7B3B] uppercase">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>{weddingConfig.couple.storyTitle}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStoryOpen(false)}
                        aria-label="Close Our Story"
                        className="rounded-full p-1 text-[#6E5D5B] hover:bg-[#F2D7D9]/40"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#5C4947]">
                      {weddingConfig.couple.storyParagraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {weddingConfig.couple.milestones.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-[#C5A059]/25 bg-[#FAF5EE] px-3 py-2.5 text-center"
                        >
                          <Heart className="mx-auto mb-1 h-3.5 w-3.5 text-[#C98690]" />
                          <div className="text-xs font-semibold text-[#3B2F2F]">
                            {m.label}
                          </div>
                          <div className="text-[11px] text-[#6E5D5B]">
                            {m.detail}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
