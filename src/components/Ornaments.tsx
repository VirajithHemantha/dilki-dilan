import React from 'react';
import { motion } from 'motion/react';

/** Thin gold line — diamond — thin gold line */
export const Divider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px w-14 sm:w-20 bg-gradient-to-r from-transparent to-[#A68846]" />
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
      <polygon points="4.5,0 9,4.5 4.5,9 0,4.5" fill="#A68846" />
    </svg>
    <span className="h-px w-14 sm:w-20 bg-gradient-to-l from-transparent to-[#A68846]" />
  </div>
);

/** Icon, small label, bold value and an optional line below it */
export const Detail: React.FC<{ icon: React.ReactNode; label: string; value: string; note?: string }> = ({
  icon,
  label,
  value,
  note,
}) => (
  <div className="flex flex-col items-center text-[#1A1A1A]">
    <span className="text-[#A68846]" aria-hidden="true">{icon}</span>
    <p className="mt-2 font-montserrat font-bold uppercase tracking-[0.3em] text-[0.65rem] sm:text-xs text-[#6B4E17]">{label}</p>
    <p className="mt-1.5 font-cinzel font-bold tracking-[0.1em] text-[1.4rem] sm:text-3xl leading-snug">{value}</p>
    {note && <p className="mt-1 font-cinzel uppercase tracking-[0.3em] text-base sm:text-lg text-[#6B4E17]">{note}</p>}
  </div>
);

/** Shared heading: small Montserrat eyebrow, gold script title, divider */
export const SectionHeading: React.FC<{ eyebrow: string; title: string; className?: string }> = ({
  eyebrow,
  title,
  className = '',
}) => (
  <motion.div
    className={`text-center ${className}`}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.9, ease: 'easeOut' }}
  >
    <p className="font-montserrat font-bold uppercase tracking-[0.4em] text-[0.7rem] sm:text-xs text-[#6B4E17]">{eyebrow}</p>
    <h2 className="mt-3 font-script text-gold-foil text-5xl sm:text-6xl text-balance leading-[1.2] tracking-normal">{title}</h2>
    <Divider className="mt-3" />
  </motion.div>
);
