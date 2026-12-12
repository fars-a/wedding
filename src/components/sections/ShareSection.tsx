import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { jsPDF } from 'jspdf';
import {
  Check,
  Copy,
  Download,
  FileText,
  Image as ImageIcon,
  MessageCircle,
  Share2,
} from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';

export const ShareSection: React.FC<{
  onNotify?: (msg: string) => void;
}> = ({ onNotify }) => {
  const [customMessage, setCustomMessage] = useState(
    weddingConfig.share.defaultMessage
  );
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [exportingType, setExportingType] = useState<'png' | 'pdf' | null>(null);

  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://example.com';

  const fullShareText = `${customMessage.trim()} ${pageUrl} ${weddingConfig.share.hashtags}`.trim();
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(fullShareText)}`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
    } catch {
      const el = document.createElement('textarea');
      el.value = pageUrl;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopiedUrl(true);
    onNotify?.('Invitation link copied to clipboard.');
    window.setTimeout(() => setCopiedUrl(false), 2500);
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: weddingConfig.share.title,
          text: customMessage.trim(),
          url: pageUrl,
        });
        onNotify?.('Thank you for sharing the invitation!');
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }
    await handleCopyUrl();
  };

  const handleDownloadPng = async () => {
    if (exportingType) return;
    setExportingType('png');
    try {
      const response = await fetch(weddingConfig.share.cardImageSrc);
      if (!response.ok) throw new Error('Failed to load card PNG');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = 'nikah-invitation-dr-nazrin-shamnaz.png';
      link.href = blobUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
      onNotify?.('Invitation card image (PNG) downloaded.');
    } catch {
      onNotify?.('Unable to download PNG right now.');
    } finally {
      setExportingType(null);
    }
  };

  const handleDownloadPdf = async () => {
    if (exportingType) return;
    setExportingType('pdf');
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Failed to load card image'));
        image.src = weddingConfig.share.cardImageSrc;
      });

      const width = img.naturalWidth || 726;
      const height = img.naturalHeight || 1024;
      const pdf = new jsPDF({
        orientation: width > height ? 'landscape' : 'portrait',
        unit: 'px',
        format: [width, height],
      });
      pdf.addImage(img, 'PNG', 0, 0, width, height);
      pdf.save('nikah-invitation-dr-nazrin-shamnaz.pdf');
      onNotify?.('Invitation card PDF downloaded.');
    } catch {
      onNotify?.('Unable to export PDF in this browser.');
    } finally {
      setExportingType(null);
    }
  };

  return (
    <section
      id="share"
      className="relative z-10 scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#5C715F] uppercase">
            Spread The Joy
          </p>
          <h2 className="mt-2 font-serif-luxury text-3xl font-semibold text-[#3B2F2F] sm:text-5xl">
            Share &amp; Save Invitation
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#6E5D5B]">
            Personalize your greeting to share with loved ones or download the
            official Nikah invitation card.
          </p>
        </motion.div>

        <div className="ivory-card mt-10 rounded-3xl p-6 sm:p-10">
          <div className="space-y-6">
            {/* Personalized Share Message */}
            <div>
              <label
                htmlFor="share-message"
                className="block text-xs font-semibold tracking-wider text-[#5C4947] uppercase"
              >
                Personalized Share Message
              </label>
              <textarea
                id="share-message"
                rows={3}
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#C5A059]/40 bg-[#FFFDF9] px-4 py-3 text-sm text-[#3B2F2F] focus:border-[#C5A059] focus:outline-none"
              />
            </div>

            {/* Share Actions */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={handleNativeShare}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B88F46] via-[#C5A059] to-[#B88F46] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FFFDF9] uppercase shadow-sm transition hover:brightness-105"
              >
                <Share2 className="h-4 w-4" />
                <span>Share Invitation</span>
              </button>

              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#258C55] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FFFDF9] uppercase shadow-sm transition hover:bg-[#1E7546]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C5A059]/60 bg-[#FFFDF9] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#5C4947] uppercase transition hover:bg-[#FAF2E4]"
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-4 w-4 text-[#5C715F]" />
                    <span className="text-[#5C715F]">Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#9E7B3B]" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>

            {/* Keepsake Card Download */}
            <div className="border-t border-[#C5A059]/25 pt-6">
              <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                <div className="flex items-center gap-4">
                  <div className="h-24 w-[68px] shrink-0 overflow-hidden rounded-lg border border-[#C5A059]/50 bg-[#FFFDF9] shadow-sm">
                    <img
                      src={weddingConfig.share.cardImageSrc}
                      alt="Official Nikah invitation card preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <h3 className="font-serif-luxury text-xl font-semibold text-[#3B2F2F]">
                      Download Official Invitation Card
                    </h3>
                    <p className="mt-1 text-xs text-[#6E5D5B]">
                      Save the formal Nikah invitation card directly as a PNG
                      image or printable PDF.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-3 sm:shrink-0">
                  <button
                    type="button"
                    disabled={exportingType !== null}
                    onClick={handleDownloadPng}
                    className="inline-flex items-center gap-2 rounded-full border border-[#C5A059] bg-[#FAF2E5] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#9E7B3B] uppercase transition hover:bg-[#F2D7D9]/45 disabled:opacity-60"
                  >
                    {exportingType === 'png' ? (
                      <Download className="h-4 w-4 animate-bounce" />
                    ) : (
                      <ImageIcon className="h-4 w-4" />
                    )}
                    <span>
                      {exportingType === 'png' ? 'Preparing...' : 'Download PNG'}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={exportingType !== null}
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center gap-2 rounded-full border border-[#5C715F]/55 bg-[#9CAF9E]/15 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#4C5F4F] uppercase transition hover:bg-[#9CAF9E]/30 disabled:opacity-60"
                  >
                    {exportingType === 'pdf' ? (
                      <Download className="h-4 w-4 animate-bounce" />
                    ) : (
                      <FileText className="h-4 w-4" />
                    )}
                    <span>
                      {exportingType === 'pdf' ? 'Preparing...' : 'Download PDF'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
