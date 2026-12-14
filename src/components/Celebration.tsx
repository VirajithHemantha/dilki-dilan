import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { SectionHeading, Divider, Detail } from './Ornaments';

export const Celebration: React.FC = () => {
  return (
    <section aria-label="Celebration details" id="celebration" className="relative py-20 sm:py-28 px-8 sm:px-6 bg-transparent">
      <div className="relative mx-auto max-w-xl text-center">
        <SectionHeading eyebrow="When & where" title="The Celebration" className="mb-10 sm:mb-12" />

        <motion.div
          className="flex flex-col items-center text-[#1A1A1A]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <Detail icon={<Calendar className="w-6 h-6" strokeWidth={1.5} />} label="The Date" value="24.01.2027" note="Sunday" />

          <Divider className="my-7" />

          <Detail icon={<Clock className="w-6 h-6" strokeWidth={1.5} />} label="The Time" value="10.00 AM" />

          <Divider className="my-7" />

          <Detail
            icon={<MapPin className="w-6 h-6" strokeWidth={1.5} />}
            label="The Venue"
            value="Sirimali Grand Meridian"
            note="Narammala"
          />

          <a
            href="https://www.google.com/maps/search/?api=1&query=Sirimali+Grand+Meridian+Narammala"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block px-9 py-3 border border-[#A68846] text-[#1A1A1A] font-montserrat font-bold uppercase text-xs tracking-[0.2em] bg-[#FBF8F3]/80 hover:bg-[#1A1A1A] hover:text-[#F3E7C9] transition-colors duration-300"
          >
            View Map
          </a>
        </motion.div>
      </div>
    </section>
  );
};
