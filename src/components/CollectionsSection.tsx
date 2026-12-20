import React from 'react';
import { motion } from 'framer-motion';
import { COLLECTIONS, CollectionInfo } from '../data/jewelleryData';
import { ArrowUpRight } from 'lucide-react';

interface CollectionsSectionProps {
  onSelectCollection: (collectionTitle: string) => void;
}

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({ onSelectCollection }) => {
  return (
    <section id="collections" className="py-28 bg-[#35131F] text-[#F8F3EA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.35em] text-[#C6A36B] font-semibold block mb-3"
          >
            Curated Masterpieces
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-6xl font-light tracking-wide text-[#F8F3EA] mb-6"
          >
            Signature <span className="italic text-[#C6A36B]">Collections</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-sm md:text-base text-[#E9D9D0]/80 font-light tracking-wide leading-relaxed"
          >
            Explore thematic chapters of royal heritage, bridal opulence, and everyday modern minimalism.
          </motion.p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COLLECTIONS.map((collection: CollectionInfo, index: number) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              onClick={() => onSelectCollection(collection.title)}
              className="group relative h-[480px] overflow-hidden cursor-pointer shadow-2xl bg-[#241B19]"
            >
              {/* Background Image with Hover Zoom */}
              <img
                src={collection.image}
                alt={collection.title}
                className="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-1000 ease-out opacity-75 group-hover:opacity-90"
              />

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#241B19] via-[#241B19]/40 to-transparent opacity-90 group-hover:opacity-75 transition-opacity duration-500" />
              <div className="absolute inset-0 border border-[#C6A36B]/20 m-4 pointer-events-none group-hover:border-[#C6A36B]/60 transition-colors duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] uppercase tracking-[0.3em] bg-[#C6A36B]/90 text-[#241B19] px-3 py-1 font-semibold">
                    {collection.itemCount} Masterworks
                  </span>
                  <div className="w-10 h-10 rounded-full bg-[#35131F]/80 border border-[#C6A36B]/50 flex items-center justify-center text-[#C6A36B] transform group-hover:bg-[#C6A36B] group-hover:text-[#241B19] transition-all duration-300">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#C6A36B] mb-2 font-medium">
                    {collection.subtitle}
                  </p>
                  <h3 className="font-serif text-3xl md:text-4xl text-[#F8F3EA] mb-3 group-hover:text-[#C6A36B] transition-colors">
                    {collection.title}
                  </h3>
                  <p className="text-xs text-[#E9D9D0]/80 font-light line-clamp-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {collection.description}
                  </p>
                  <div className="mt-4 w-12 h-[1px] bg-[#C6A36B] group-hover:w-full transition-all duration-500" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
