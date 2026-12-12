import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Info, RotateCcw, Send, Sparkles } from 'lucide-react';
import { weddingConfig, type SeededWish } from '../../config/weddingConfig';
import { WatercolorFloralCorner } from '../decor/WatercolorFloral';

const STORAGE_KEY = 'nazrin-shamnaz-wedding-wishes-v1';

export const WishesSection: React.FC<{
  onNotify?: (msg: string) => void;
}> = ({ onNotify }) => {
  const [wishes, setWishes] = useState<SeededWish[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors and fall back to seeded wishes
    }
    return weddingConfig.wishes.seededWishes;
  });

  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (cleanMsg.length < 4) {
      setError('Please write a brief wish or Du’a.');
      return;
    }

    const newWish: SeededWish = {
      id: `wish-${Date.now()}`,
      name: cleanName,
      relation: relation.trim() || 'Guest Blessing',
      message: cleanMsg,
      timestamp: 'Saved in your browser',
    };

    setWishes((prev) => [newWish, ...prev]);
    setName('');
    setRelation('');
    setMessage('');
    setError(null);
    onNotify?.('Your blessing has been added to the floral wall.');
  };

  const handleReset = () => {
    setWishes(weddingConfig.wishes.seededWishes);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    onNotify?.('Wishes reset to the default family blessings.');
  };

  return (
    <section
      id="wishes"
      className="relative z-10 scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#5C715F] uppercase">
            Prayers &amp; Blessings
          </p>
          <h2 className="mt-2 font-serif-luxury text-3xl font-semibold text-[#3B2F2F] sm:text-5xl">
            Wedding Wishes
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#6E5D5B]">
            Compose a heartfelt Du’a or congratulatory note for{' '}
            {weddingConfig.bride.shortName} &amp; {weddingConfig.groom.shortName}.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Wish Form */}
          <div className="ivory-card rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="wish-name"
                  className="block text-xs font-semibold tracking-wider text-[#5C4947] uppercase"
                >
                  Your Name <span className="text-[#C98690]">*</span>
                </label>
                <input
                  id="wish-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="e.g., Zainab & Kareem"
                  className="mt-1.5 w-full rounded-xl border border-[#C5A059]/40 bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#3B2F2F] placeholder-[#A2938E] focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="wish-relation"
                  className="block text-xs font-semibold tracking-wider text-[#5C4947] uppercase"
                >
                  City or Relation (Optional)
                </label>
                <input
                  id="wish-relation"
                  type="text"
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  placeholder="e.g., Ernakulam / Cousin"
                  className="mt-1.5 w-full rounded-xl border border-[#C5A059]/40 bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#3B2F2F] placeholder-[#A2938E] focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="wish-message"
                  className="block text-xs font-semibold tracking-wider text-[#5C4947] uppercase"
                >
                  Your Wish or Du’a <span className="text-[#C98690]">*</span>
                </label>
                <textarea
                  id="wish-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Write a warm blessing..."
                  className="mt-1.5 w-full rounded-xl border border-[#C5A059]/40 bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#3B2F2F] placeholder-[#A2938E] focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              {/* Quick Blessing Chips */}
              <div>
                <span className="text-[11px] font-medium text-[#6E5D5B]">
                  Quick Du’a suggestions:
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {weddingConfig.wishes.presetBlessings.map((preset, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setMessage(preset);
                        if (error) setError(null);
                      }}
                      className="rounded-full border border-[#C5A059]/35 bg-[#FAF4EB] px-2.5 py-1 text-left text-[11px] text-[#6E5D5B] transition hover:border-[#C5A059] hover:text-[#3B2F2F]"
                    >
                      + Blessing {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs text-[#A94452]">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B88F46] via-[#C5A059] to-[#B88F46] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#FFFDF9] uppercase shadow-sm transition hover:brightness-105"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Post Wish</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset wishes to defaults"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A059]/45 bg-[#FFFDF9] px-4 py-3 text-xs font-medium text-[#6E5D5B] transition hover:bg-[#FAF2E4] hover:text-[#3B2F2F]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Local-only Transparency Notice */}
              <div className="flex items-start gap-2 rounded-xl border border-[#9CAF9E]/45 bg-[#9CAF9E]/12 p-3 text-[11px] leading-relaxed text-[#4C5F4F]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  Wishes are saved only in this browser’s local memory
                  (localStorage) for your personal preview and are not shared
                  with other visitors.
                </span>
              </div>
            </form>
          </div>

          {/* Animated Floral Wishes Cards */}
          <div className="space-y-4 lg:col-span-7">
            <AnimatePresence initial={false}>
              {wishes.map((wish) => (
                <motion.article
                  key={wish.id}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="ivory-card relative overflow-hidden rounded-2xl p-5 sm:p-6"
                >
                  <WatercolorFloralCorner
                    position="top-right"
                    className="absolute -top-5 -right-5 h-24 w-24 opacity-40"
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F2D7D9]/65 text-[#B9727D]">
                          <Heart className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="font-serif-luxury text-xl font-semibold text-[#3B2F2F]">
                            {wish.name}
                          </h3>
                          <p className="text-[11px] font-medium tracking-wider text-[#9E7B3B] uppercase">
                            {wish.relation}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF2E5] px-2.5 py-0.5 text-[10px] font-medium text-[#6E5D5B]">
                        <Sparkles className="h-2.5 w-2.5 text-[#C5A059]" />
                        {wish.timestamp}
                      </span>
                    </div>

                    <p className="mt-3 font-serif-luxury text-lg leading-relaxed italic text-[#5C4947]">
                      “{wish.message}”
                    </p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
