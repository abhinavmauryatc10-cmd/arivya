import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Compass } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onDiscoverWorldClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onDiscoverWorldClick }) => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#241B19] flex items-center justify-center">
      {/* Background Image with Cinematic Zoom & Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 3, ease: 'easeOut' }}
          src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=2000&auto=format&fit=crop"
          alt="AURÉVYA Royal Bridal Necklace"
          className="w-full h-full object-cover object-center opacity-60 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#241B19] via-[#35131F]/50 to-[#241B19]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#241B19]/30 to-[#241B19]" />
      </div>

      {/* Floating Gold Particles / Shimmer Effect */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/5 w-2 h-2 rounded-full bg-[#C6A36B] opacity-70 animate-ping" />
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-[#C6A36B] opacity-60 animate-pulse" />
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 rounded-full bg-[#E9D9D0] opacity-50 animate-bounce" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center text-[#F8F3EA] flex flex-col items-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center space-x-2 bg-[#C6A36B]/20 border border-[#C6A36B]/40 px-5 py-2 rounded-full mb-8 backdrop-blur-sm"
        >
          <Sparkles size={16} className="text-[#C6A36B]" />
          <span className="text-xs uppercase tracking-[0.3em] text-[#C6A36B] font-semibold">
            Haute Joaillerie & Royal Heritage
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-[0.1em] font-light leading-[1.1] mb-6 drop-shadow-2xl"
        >
          A LEGACY OF <span className="italic text-[#C6A36B]">ELEGANCE.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="font-sans text-lg md:text-xl tracking-[0.15em] text-[#E9D9D0] max-w-2xl mb-12 font-light leading-relaxed"
        >
          Where Indian royal artistry meets European haute joaillerie. Jewellery crafted to become your family's eternal legacy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
        >
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-4 bg-[#C6A36B] text-[#241B19] font-medium uppercase tracking-[0.25em] text-xs hover:bg-[#F8F3EA] transition-all duration-300 shadow-2xl flex items-center justify-center space-x-3 group"
          >
            <span>Explore The Collection</span>
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
          </button>

          <button
            onClick={onDiscoverWorldClick}
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-[#C6A36B]/60 text-[#F8F3EA] font-medium uppercase tracking-[0.25em] text-xs hover:border-[#C6A36B] hover:bg-[#C6A36B]/10 transition-all duration-300 flex items-center justify-center space-x-3"
          >
            <Compass size={16} className="text-[#C6A36B]" />
            <span>Discover Our World</span>
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 hidden md:flex flex-col items-center opacity-70">
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#C6A36B] mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#C6A36B] to-transparent animate-pulse" />
      </div>
    </section>
  );
};
