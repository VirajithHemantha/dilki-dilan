import React from 'react';
import { motion } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { Divider } from './Ornaments';

interface PersonCardProps {
  relation: string;
  family: string;
  name: string;
  /** Rounded corners of the white card and of the gold line inside it */
  outer: string;
  inner: string;
}

const PersonCard: React.FC<PersonCardProps> = ({ relation, family, name, outer, inner }) => (
  <motion.div
    className={`w-full max-w-sm bg-white p-2.5 shadow-[0_20px_45px_rgba(80,60,30,0.16)] ${outer}`}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.9, ease: 'easeOut' }}
  >
    <div className={`flex flex-col items-center border border-[#A68846]/60 px-4 pt-16 pb-16 ${inner}`}>
      <p className="font-montserrat font-bold uppercase tracking-[0.25em] text-[0.65rem] sm:text-xs text-[#6B4E17]">{relation}</p>
      <p className="mt-3 font-cinzel text-base sm:text-lg leading-[1.65] text-[#1A1A1A]">
        Mr. {family}
        <br />
        &amp; Mrs. {family}
      </p>
      <p className="mt-9 font-script text-gold-foil text-6xl sm:text-7xl leading-[1.2]">{name}</p>
    </div>
  </motion.div>
);

export const NoteFromUs: React.FC = () => {
  const [searchParams] = useSearchParams();
  const prefix = searchParams.get('prefix');
  const name = searchParams.get('name');
  const guestName = name ? `${prefix ? `${prefix} ` : ''}${name}` : null;

  return (
    <section
      aria-label="Wedding invitation"
      id="note"
      className="relative py-20 sm:py-28 px-8 sm:px-6 flex justify-center bg-transparent"
    >
      <motion.div
        className="relative w-full max-w-xl flex flex-col items-center text-center text-[#1A1A1A]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
      >
        <p className="font-cormorant italic text-[#1A1A1A] text-xl sm:text-2xl leading-snug">
          With the blessings of our families
        </p>

        <Divider className="my-6" />

        <p className="font-cormorant italic text-xl sm:text-2xl leading-relaxed text-[#1A1A1A]">
          we request the honour of the presence of
        </p>
        <p className="mt-2 font-cinzel font-bold text-[#6B4E17] text-2xl sm:text-3xl leading-tight">
          {guestName ?? 'You'}
        </p>
        <p className="mt-2 font-cormorant italic text-xl sm:text-2xl leading-relaxed text-[#1A1A1A]">
          at the marriage of
        </p>

        <div className="mt-10 w-full flex flex-col items-center">
          <PersonCard
            relation="Beloved daughter of"
            family="Wickramasinghe"
            name="Dilki"
            outer="rounded-tl-[7.5rem] rounded-br-[7.5rem]"
            inner="rounded-tl-[6.875rem] rounded-br-[6.875rem]"
          />

          <div className="my-10 sm:my-12 w-20 h-20 rounded-full border-[5px] border-white bg-gradient-to-br from-[#B8923F] to-[#6B4E17] shadow-[0_12px_28px_rgba(107,78,23,0.35)] flex items-center justify-center">
            <span className="font-script text-4xl leading-none text-white">&amp;</span>
          </div>

          <PersonCard
            relation="Beloved son of"
            family="Pathirana"
            name="Dilan"
            outer="rounded-tr-[7.5rem] rounded-bl-[7.5rem]"
            inner="rounded-tr-[6.875rem] rounded-bl-[6.875rem]"
          />
        </div>

        <Divider className="mt-14 mb-7" />

        <p className="font-cinzel font-bold tracking-[0.1em] text-[1.4rem] sm:text-3xl">24 · 01 · 2027</p>
        <p className="mt-1 font-cinzel tracking-[0.3em] text-lg sm:text-xl text-[#6B4E17]">SUNDAY</p>
        <p className="mt-4 font-montserrat font-bold uppercase tracking-[0.2em] text-[0.7rem] sm:text-xs">At 10.00 in the morning</p>
        <p className="mt-3 font-cinzel text-base sm:text-lg leading-relaxed text-[#1A1A1A]">Sirimali Grand Meridian,<br />Narammala</p>

        <p className="mt-7 font-montserrat font-medium text-sm sm:text-base leading-relaxed text-[#1A1A1A] max-w-[18rem] sm:max-w-md">
          Join us as we celebrate love, laughter and the beginning of a beautiful journey together
        </p>
      </motion.div>
    </section>
  );
};
