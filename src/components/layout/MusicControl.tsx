import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, Volume2 } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';

export const MusicControl: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    setHasInteracted(true);
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="fixed bottom-5 left-4 z-40 sm:bottom-6 sm:left-6">
      <audio
        ref={audioRef}
        src={weddingConfig.music.audioSrc}
        loop
        preload="none"
      />
      <motion.button
        type="button"
        onClick={togglePlay}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        aria-label={
          isPlaying
            ? 'Pause background wedding music'
            : 'Play background wedding music'
        }
        aria-pressed={isPlaying}
        className="group flex items-center gap-3 rounded-full border border-[#C5A059]/55 bg-[#FFFDF9]/95 py-2 pr-4 pl-2.5 text-left shadow-[0_10px_30px_-8px_rgba(92,69,58,0.22)] backdrop-blur-md transition hover:border-[#C5A059]"
      >
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
            isPlaying
              ? 'bg-gradient-to-br from-[#C5A059] to-[#9E7B3B] text-[#FFFDF9]'
              : 'bg-[#F2D7D9]/65 text-[#3B2F2F] group-hover:bg-[#E8B4BC]/75'
          }`}
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="ml-0.5 h-4 w-4" />
          )}
        </span>

        <div className="hidden sm:block">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#9E7B3B] uppercase">
            {isPlaying ? (
              <>
                <Volume2 className="h-3 w-3" />
                <span>Playing Melody</span>
              </>
            ) : (
              <>
                <Music className="h-3 w-3" />
                <span>{hasInteracted ? 'Paused' : 'Play Music'}</span>
              </>
            )}
          </div>
          <div className="text-xs font-medium text-[#3B2F2F]">
            {weddingConfig.music.title}
          </div>
        </div>

        {/* Equalizer bars when playing */}
        {isPlaying && (
          <div
            aria-hidden="true"
            className="flex h-4 items-end gap-0.5 pr-1"
          >
            {[0, 0.2, 0.4].map((delay, i) => (
              <motion.span
                key={i}
                className="w-0.5 rounded-full bg-[#C5A059]"
                animate={{ height: ['4px', '14px', '6px', '12px', '4px'] }}
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  delay,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        )}
      </motion.button>
    </div>
  );
};
