import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../data/jewelleryData';
import { Sparkles, Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-28 bg-[#F8F3EA] text-[#241B19] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.35em] text-[#C6A36B] font-semibold block mb-3">
            Royal Patrons & Connoisseurs
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-light tracking-wide text-[#35131F] mb-6">
            Words of <span className="italic text-[#C6A36B]">Legacy</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-[#241B19]/70 font-light tracking-wide">
            Reflections from those who wear our masterworks across generations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="bg-white p-8 md:p-10 border border-[#C6A36B]/30 shadow-xl flex flex-col justify-between relative group hover:border-[#C6A36B] transition-colors"
            >
              <Quote size={40} className="text-[#C6A36B]/20 mb-6" />
              <p className="font-serif text-lg md:text-xl text-[#35131F] italic font-light leading-relaxed mb-8">
                "{t.quote}"
              </p>
              <div>
                <p className="font-serif text-lg font-medium text-[#35131F]">{t.author}</p>
                <p className="text-xs uppercase tracking-widest text-[#C6A36B] mt-1">{t.role}</p>
                <p className="text-[10px] uppercase tracking-wider text-[#241B19]/50 mt-0.5">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
