import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CRAFTSMANSHIP_STAGES } from '../data/jewelleryData';
import { Sparkles } from 'lucide-react';

export const CraftsmanshipTimeline: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>('01');

  const currentStage = CRAFTSMANSHIP_STAGES.find((s) => s.id === activeStageId) || CRAFTSMANSHIP_STAGES[0];

  return (
    <section id="craft" className="py-28 bg-[#241B19] text-[#F8F3EA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.35em] text-[#C6A36B] font-semibold block mb-3">
            Centuries of Heritage
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-light tracking-wide text-[#F8F3EA] mb-6">
            From Sketch to <span className="italic text-[#C6A36B]">Timeless Masterpiece</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-[#E9D9D0]/80 font-light tracking-wide leading-relaxed">
            Witness the five sacred stages of creation practiced by master karigars in our Jaipur ateliers.
          </p>
        </div>

        {/* Stage Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
          {CRAFTSMANSHIP_STAGES.map((stage) => (
            <button
              key={stage.id}
              onClick={() => setActiveStageId(stage.id)}
              className={`p-6 text-left border transition-all duration-300 relative group ${
                activeStageId === stage.id
                  ? 'bg-[#35131F] border-[#C6A36B] shadow-xl'
                  : 'bg-[#241B19] border-[#C6A36B]/30 hover:border-[#C6A36B]/60'
              }`}
            >
              <div className="flex justify-between items-center mb-3">
                <span className={`font-serif text-2xl font-light ${activeStageId === stage.id ? 'text-[#C6A36B]' : 'text-[#F8F3EA]/50'}`}>
                  {stage.id}
                </span>
                <Sparkles size={16} className={`transition-opacity ${activeStageId === stage.id ? 'text-[#C6A36B] opacity-100' : 'opacity-0'}`} />
              </div>
              <h3 className="font-serif text-lg text-[#F8F3EA] font-normal mb-1 group-hover:text-[#C6A36B] transition-colors">
                {stage.title}
              </h3>
              <p className="text-[10px] uppercase tracking-widest text-[#E9D9D0]/60 line-clamp-1">
                {stage.subtitle}
              </p>
              {activeStageId === stage.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C6A36B]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Active Stage Showcase */}
        <div className="bg-[#35131F] border border-[#C6A36B]/40 shadow-2xl grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto">
            <motion.img
              key={currentStage.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              src={currentStage.image}
              alt={currentStage.title}
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-6 p-8 md:p-16 flex flex-col justify-center">
            <motion.div
              key={currentStage.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="text-xs uppercase tracking-[0.3em] text-[#C6A36B] font-semibold block mb-4">
                Stage {currentStage.id} — {currentStage.subtitle}
              </span>
              <h3 className="font-serif text-3xl md:text-5xl font-light text-[#F8F3EA] mb-6">
                {currentStage.title}
              </h3>
              <p className="font-sans text-base md:text-lg text-[#E9D9D0]/90 font-light leading-relaxed mb-8">
                {currentStage.description}
              </p>
              <div className="flex items-center space-x-3 text-[#C6A36B] text-xs uppercase tracking-[0.25em]">
                <Sparkles size={14} />
                <span>Handcrafted in Jaipur, India</span>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};
