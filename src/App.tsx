import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { FloatingPetals } from './components/decor/FloatingPetals';
import { IslamicPatternBg } from './components/decor/IslamicPatternBg';
import { BackToTop } from './components/layout/BackToTop';
import { MusicControl } from './components/layout/MusicControl';
import { Navbar } from './components/layout/Navbar';
import { Toast, type ToastMessage } from './components/layout/Toast';
import { CountdownSection } from './components/sections/CountdownSection';
import { CoupleSection } from './components/sections/CoupleSection';
import { EventsTimeline } from './components/sections/EventsTimeline';
import { Footer } from './components/sections/Footer';
import { HeroInvitation } from './components/sections/HeroInvitation';
import { OpeningEnvelope } from './components/sections/OpeningEnvelope';
import { ShareSection } from './components/sections/ShareSection';
import { VenueSection } from './components/sections/VenueSection';

export function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(true);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (text: string, tone: 'success' | 'info' = 'success') => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), text, tone });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3200);
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#FAF7F2] text-[#3B2F2F]">
        <IslamicPatternBg />

        <Toast toast={toast} onDismiss={() => setToast(null)} />

        <AnimatePresence mode="wait">
          {envelopeOpen && (
            <OpeningEnvelope
              key="opening-envelope"
              onComplete={() => setEnvelopeOpen(false)}
            />
          )}
        </AnimatePresence>

        {!envelopeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
          >
            <FloatingPetals count={12} showSparkles />
            <Navbar />

            <main>
              <HeroInvitation />
              <CoupleSection />
              <CountdownSection />
              <EventsTimeline onNotify={(msg) => showToast(msg)} />
              <VenueSection onNotify={(msg) => showToast(msg)} />
              <ShareSection onNotify={(msg) => showToast(msg)} />
            </main>

            <Footer />
            <MusicControl />
            <BackToTop />
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
