import React from 'react';
import { Divider } from './Ornaments';

export const Footer: React.FC = () => {
  return (
    <footer aria-label="Footer" className="relative py-20 sm:py-28 px-8 sm:px-6 text-center bg-transparent">
      <div className="relative mx-auto max-w-lg">
        <Divider className="mb-6" />

        <h2 className="font-script text-gold-foil text-5xl sm:text-6xl text-balance leading-[1.2] tracking-normal">
          With Love, Until Then
        </h2>
        <p className="mt-3 font-script text-3xl sm:text-4xl text-[#1A1A1A]">Dilki &amp; Dilan</p>
        <p className="mt-2 font-cinzel font-bold tracking-[0.2em] text-base text-[#1A1A1A]">24 · 01 · 2027</p>

        <Divider className="mt-8" />

        <p className="mt-10 font-montserrat font-medium text-xs leading-relaxed text-[#1A1A1A]">
          Want a beautiful wedding website like this? Create yours with{' '}
          <a
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#6B4E17] underline underline-offset-4 decoration-[#A68846]/50 hover:text-[#1A1A1A] transition-colors"
            href="https://wa.me/94707819074"
          >
            invitemint
          </a>
        </p>
      </div>
    </footer>
  );
};
