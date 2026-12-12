import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { WatercolorFloralCorner } from '../decor/WatercolorFloral';

export const VenueSection: React.FC<{
  onNotify?: (msg: string) => void;
}> = ({ onNotify }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(weddingConfig.venue.fullAddress);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = weddingConfig.venue.fullAddress;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    onNotify?.('Venue address copied to clipboard.');
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="venue"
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
            Ceremony Destination
          </p>
          <h2 className="mt-2 font-serif-luxury text-3xl font-semibold text-[#3B2F2F] sm:text-5xl">
            The Wedding Venue
          </h2>
        </motion.div>

        <div className="ivory-card relative mt-12 overflow-hidden rounded-3xl p-4 sm:p-8">
          <WatercolorFloralCorner
            position="top-right"
            className="absolute -top-4 -right-4 h-32 w-32 opacity-45"
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Venue Photo & Address */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#C5A059]/35 bg-[#FAF4EC]">
                <img
                  src={weddingConfig.venue.photoSrc}
                  alt={weddingConfig.venue.photoAlt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2D7D9]/60 text-[#8F4E59]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-serif-luxury text-2xl font-semibold text-[#3B2F2F]">
                      {weddingConfig.venue.name}
                    </h3>
                    <address className="mt-1 not-italic text-sm leading-relaxed text-[#5C4947]">
                      {weddingConfig.venue.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <p className="mt-2 text-xs text-[#5C715F]">
                      {weddingConfig.venue.parkingNote}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={weddingConfig.venue.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B88F46] via-[#C5A059] to-[#B88F46] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#FFFDF9] uppercase shadow-sm transition hover:brightness-105"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Get Directions</span>
                    <ExternalLink className="h-3 w-3 opacity-80" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/60 bg-[#FFFDF9] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#5C4947] uppercase transition hover:bg-[#F2D7D9]/35"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#5C715F]" />
                        <span className="text-[#5C715F]">Copied Address!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#9E7B3B]" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Configurable Google Maps Embed */}
            <div className="lg:col-span-6">
              <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-[#C5A059]/40 bg-[#F5EFE6] lg:h-full lg:min-h-[380px]">
                <iframe
                  title={`Map showing ${weddingConfig.venue.name}`}
                  src={weddingConfig.venue.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
