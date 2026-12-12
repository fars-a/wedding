import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';

export const PhotoGallery: React.FC = () => {
  const photos = weddingConfig.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative z-10 scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#5C715F] uppercase">
            Moments &amp; Traditions
          </p>
          <h2 className="mt-2 font-serif-luxury text-3xl font-semibold text-[#3B2F2F] sm:text-5xl">
            Floral Gallery
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#6E5D5B]">
            Glimpses of Malabar heritage, jasmine garlands, and wedding
            preparations. Select any frame to inspect in full screen.
          </p>
        </motion.div>

        {/* Responsive Masonry-Inspired Floral Grid */}
        <div className="mt-12 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {photos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open photo: ${photo.caption}`}
                className="group relative block w-full overflow-hidden rounded-2xl border border-[#C5A059]/45 bg-[#FFFDF9] p-2.5 text-left shadow-[0_14px_38px_-16px_rgba(92,69,58,0.18)] transition hover:border-[#C5A059] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <div className="relative overflow-hidden rounded-xl bg-[#FAF4EC]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      photo.aspect === 'portrait'
                        ? 'aspect-[4/5]'
                        : 'aspect-square'
                    }`}
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#2F2323]/70 via-[#2F2323]/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <div className="flex justify-end">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFDF9]/90 text-[#3B2F2F] shadow">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold tracking-widest text-[#F0D79A] uppercase">
                        {photo.category}
                      </span>
                      <p className="font-serif-luxury text-lg font-medium text-[#FFFDF9]">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Subtle Floral Frame Caption Strip */}
                <div className="flex items-center justify-between px-1.5 pt-2.5 pb-1">
                  <span className="font-serif-luxury text-base font-medium text-[#3B2F2F]">
                    {photo.caption}
                  </span>
                  <span className="text-[10px] font-semibold tracking-wider text-[#9E7B3B] uppercase">
                    {photo.category}
                  </span>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo lightbox: ${activePhoto.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#231919]/88 p-4 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="fixed top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#E5C787]/50 bg-[#FFFDF9]/15 text-[#FFFDF9] transition hover:bg-[#FFFDF9]/25"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="fixed left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#E5C787]/50 bg-[#FFFDF9]/15 text-[#FFFDF9] transition hover:bg-[#FFFDF9]/25 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="fixed right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#E5C787]/50 bg-[#FFFDF9]/15 text-[#FFFDF9] transition hover:bg-[#FFFDF9]/25 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] max-w-3xl overflow-hidden rounded-3xl border border-[#C5A059]/60 bg-[#FFFDF9] p-3 shadow-2xl"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[72vh] w-full rounded-2xl object-contain bg-[#FAF4EC]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-3 pb-1">
                <div>
                  <span className="text-[10px] font-semibold tracking-widest text-[#9E7B3B] uppercase">
                    {activePhoto.category}
                  </span>
                  <h3 className="font-serif-luxury text-xl font-semibold text-[#3B2F2F]">
                    {activePhoto.caption}
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#6E5D5B]">
                  {activeIndex + 1} / {photos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
