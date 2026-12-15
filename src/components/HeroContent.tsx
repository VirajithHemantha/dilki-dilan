import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useGuestName } from '../guest';

const VIDEO_SRC = '/hero-intro.mp4';
const FIRST_FRAME_SRC = '/hero-first-frame.jpg';
const LAST_FRAME_SRC = '/hero-last-frame.jpg';
// Safety net after tapping: if the video stalls, still reveal the names.
const FALLBACK_MS = 9000;

interface HeroContentProps {
  /** Called on the first tap — used to start the background music. */
  onStart?: () => void;
}

export const HeroContent: React.FC<HeroContentProps> = ({ onStart }) => {
  const guestName = useGuestName();

  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [videoDone, setVideoDone] = useState(false);

  useEffect(() => {
    if (!started) return;
    const t = window.setTimeout(() => setVideoDone(true), FALLBACK_MS);
    return () => window.clearTimeout(t);
  }, [started]);

  const handleTap = () => {
    if (started) return;
    setStarted(true);
    onStart?.();
    const v = videoRef.current;
    if (v) {
      v.muted = true;
      v.play().catch(() => setVideoDone(true));
    } else {
      setVideoDone(true);
    }
  };

  return (
    <section
      aria-label="Hero — Dilki and Dilan"
      className={`relative h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-[#F7F2EC] ${started ? '' : 'cursor-pointer'}`}
      onClick={handleTap}
    >
      {/* Soft lace backdrop visible on wide screens around the portrait frame */}
      <img
        src="/rose-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-60 blur-[2px] scale-105"
      />

      {/* Portrait stage: full-bleed on phones, centred 9:16 card on larger screens */}
      <div className="relative w-full h-full md:w-auto md:aspect-[9/16] md:shadow-[0_30px_80px_rgba(80,60,30,0.25)] [container-type:size]">
        {/* Last frame always sits underneath so there is never a flash */}
        <img
          src={videoDone ? LAST_FRAME_SRC : FIRST_FRAME_SRC}
          alt="Ivory pearl-flower frame"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          decoding="async"
        />

        <AnimatePresence>
          {!videoDone && (
            <motion.video
              key="hero-video"
              ref={videoRef}
              src={VIDEO_SRC}
              poster={FIRST_FRAME_SRC}
              className="absolute inset-0 w-full h-full object-cover"
              muted
              playsInline
              preload="auto"
              onEnded={() => setVideoDone(true)}
              onError={() => setVideoDone(true)}
              exit={{ opacity: 0, transition: { duration: 0.8 } }}
            />
          )}
        </AnimatePresence>

        {/* Tap hint — shown until the intro is started */}
        <AnimatePresence>
          {!started && (
            <motion.div
              key="tap-hint"
              className="absolute inset-x-0 bottom-[9cqh] z-10 flex flex-col items-center pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.4 } }}
              transition={{ delay: 0.6, duration: 1 }}
            >
              <motion.span
                className="font-montserrat font-bold uppercase tracking-[0.4em] text-[clamp(0.65rem,2.8cqw,0.8rem)] text-[#1A1A1A] bg-[#FBF8F3]/80 px-5 py-2 border border-[#A68846]/50"
                animate={{ opacity: [1, 0.45, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                Tap to open
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Names — revealed only after the video has finished */}
        <AnimatePresence>
          {videoDone && (
            <motion.div
              key="names"
              className="absolute inset-0 z-10 flex items-center justify-center px-[14%] text-center"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.35, delayChildren: 0.4 } } }}
            >
              <h1 className="flex flex-col items-center">
                {guestName && (
                  <motion.span
                    variants={fade}
                    className="mb-[5cqh] flex flex-col items-center"
                  >
                    <span className="font-montserrat font-bold uppercase text-[#1A1A1A] tracking-[0.3em] text-[clamp(0.55rem,2.5cqw,0.75rem)]">
                      We cordially invite
                    </span>
                    <span className="font-cormorant italic text-[#6B4E17] mt-1 text-[clamp(1rem,5.5cqw,1.8rem)] leading-tight">
                      {guestName}
                    </span>
                    <span className="font-cormorant italic text-[#1A1A1A] mt-1 text-[clamp(0.75rem,3.5cqw,1.1rem)] leading-snug">
                      to celebrate our special day with us
                    </span>
                  </motion.span>
                )}

                <motion.span
                  variants={fade}
                  className="font-montserrat font-bold uppercase text-[#1A1A1A] tracking-[0.4em] text-[clamp(0.55rem,2.5cqw,0.75rem)] mb-[3cqh]"
                >
                  The Wedding Of
                </motion.span>

                <motion.span
                  variants={fade}
                  className="font-script text-gold-foil leading-[1.05] text-[clamp(2.75rem,16cqw,6rem)]"
                >
                  Dilki
                </motion.span>

                <motion.span
                  variants={fade}
                  className="flex items-center gap-3 my-[1cqh]"
                  aria-label="and"
                >
                  <span className="h-px w-[10cqw] bg-gradient-to-r from-transparent to-[#A68846]" />
                  <span className="font-script text-[#6B4E17] text-[clamp(1.1rem,6cqw,2.2rem)]">&amp;</span>
                  <span className="h-px w-[10cqw] bg-gradient-to-l from-transparent to-[#A68846]" />
                </motion.span>

                <motion.span
                  variants={fade}
                  className="font-script text-gold-foil leading-[1.05] text-[clamp(2.75rem,16cqw,6rem)]"
                >
                  Dilan
                </motion.span>

                <motion.span
                  variants={fade}
                  className="mt-[4cqh] font-cinzel font-bold text-[#1A1A1A] tracking-[0.2em] text-[clamp(0.95rem,4.6cqw,1.5rem)]"
                >
                  24 · 01 · 2027
                </motion.span>
                <motion.span
                  variants={fade}
                  className="mt-[1.2cqh] font-cinzel text-[#1A1A1A] tracking-[0.04em] leading-relaxed text-[clamp(0.75rem,3.4cqw,1.1rem)]"
                >
                  Sirimali Grand Meridian,<br />Narammala
                </motion.span>
              </h1>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll cue */}
        {videoDone && (
          <motion.div
            className="absolute bottom-[3cqh] left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
            aria-hidden="true"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
          >
            <div className="w-px h-7" style={{ background: 'linear-gradient(180deg, transparent, rgba(166,136,70,0.7))' }} />
            <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
              <path d="M1 1L7 7L13 1" stroke="#A68846" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        )}
      </div>
    </section>
  );
};

const fade = {
  hidden: { opacity: 0, y: 14, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.1, ease: 'easeOut' as const } },
};
