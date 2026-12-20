import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface FestiveCampaignProps {
  onExploreCollection: (collectionTitle: string) => void;
}

export const FestiveCampaign: React.FC<FestiveCampaignProps> = ({ onExploreCollection }) => {
  return (
    <section id="festive" className="py-28 bg-[#241B19] text-[#F8F3EA] relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=2000&auto=format&fit=crop"
          alt="Festive Campaign"
          className="w-full h-full object-cover opacity-30 filter brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#241B19] via-[#241B19]/80 to-[#241B19]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-2 text-[#C6A36B] text-xs uppercase tracking-[0.3em] mb-4"
          >
            <Sparkles size={14} />
            <span>Diwali & Gala Nocturne</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-7xl font-light tracking-wide text-[#F8F3EA] mb-6"
          >
            The Festive <span className="italic text-[#C6A36B]">Edit.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-base md:text-lg text-[#E9D9D0]/80 font-light leading-relaxed mb-10"
          >
            Dramatic jewel-toned emeralds, Burmese rubies, and uncut Polki necklaces designed to captivate under chandeliers and illuminate every celebration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <button
              onClick={() => onExploreCollection('The Festive Edit')}
              className="px-8 py-4 bg-[#C6A36B] text-[#241B19] font-medium uppercase tracking-[0.25em] text-xs hover:bg-[#F8F3EA] transition-all duration-300 shadow-2xl"
            >
              Discover The Festive Edit
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
