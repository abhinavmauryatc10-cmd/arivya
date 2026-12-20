import React from 'react';
import { motion } from 'framer-motion';

export const WorldOfAurevya: React.FC = () => {
  return (
    <section className="py-28 bg-[#F8F3EA] text-[#241B19] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Editorial Image Stack */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative z-10 rounded-none overflow-hidden shadow-2xl aspect-[4/5]"
            >
              <img
                src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop"
                alt="Aurévya Editorial Heritage"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
            
            {/* Secondary overlapping image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute -bottom-10 -right-6 md:-right-10 w-2/3 z-20 hidden sm:block shadow-2xl border-4 border-[#F8F3EA]"
            >
              <img
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop"
                alt="Detail Craft"
                className="w-full h-48 md:h-64 object-cover"
              />
            </motion.div>

            {/* Decorative Gold Frame */}
            <div className="absolute -top-6 -left-6 w-full h-full border border-[#C6A36B]/40 z-0 pointer-events-none hidden md:block" />
          </div>

          {/* Right Editorial Copy */}
          <div className="lg:col-span-6 lg:pl-12 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs uppercase tracking-[0.3em] text-[#C6A36B] font-semibold block mb-4">
                The House of Aurévya
              </span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-wide text-[#35131F] leading-[1.15] mb-8">
                More Than Jewellery. <br />
                <span className="italic text-[#C6A36B]">An Eternal Expression.</span>
              </h2>
              <p className="font-sans text-base md:text-lg text-[#241B19]/80 font-light leading-relaxed mb-6">
                Founded on the confluence of imperial Indian court aesthetics and refined European haute joaillerie, AURÉVYA creates wearable masterworks that transcend transient fashion.
              </p>
              <p className="font-sans text-sm md:text-base text-[#241B19]/70 font-light leading-relaxed mb-10">
                Every uncut Polki diamond, every grain of pure 22K gold, and every meticulously hand-set emerald is an ode to timeless grace. Our creations are not merely adorned; they are inherited.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#C6A36B]/30">
                <div>
                  <p className="font-serif text-3xl md:text-4xl text-[#35131F] font-light">100%</p>
                  <p className="text-[11px] uppercase tracking-widest text-[#C6A36B] mt-1">Conflict Free</p>
                </div>
                <div>
                  <p className="font-serif text-3xl md:text-4xl text-[#35131F] font-light">22K</p>
                  <p className="text-[11px] uppercase tracking-widest text-[#C6A36B] mt-1">Hallmarked Gold</p>
                </div>
                <div>
                  <p className="font-serif text-3xl md:text-4xl text-[#35131F] font-light">GIA</p>
                  <p className="text-[11px] uppercase tracking-widest text-[#C6A36B] mt-1">Certified Gems</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
