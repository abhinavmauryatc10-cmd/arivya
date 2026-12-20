import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

interface BridalExperienceProps {
  onOpenConsultation: () => void;
}

export const BridalExperience: React.FC<BridalExperienceProps> = ({ onOpenConsultation }) => {
  return (
    <section id="bridal" className="py-28 bg-[#35131F] text-[#F8F3EA] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C6A36B_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-2 text-[#C6A36B] text-xs uppercase tracking-[0.3em] mb-4">
                <Sparkles size={14} />
                <span>The Bridal Atelier</span>
              </div>

              <h2 className="font-serif text-4xl md:text-6xl font-light tracking-wide text-[#F8F3EA] mb-6 leading-tight">
                For the Moments That <br />
                <span className="italic text-[#C6A36B]">Become Memories.</span>
              </h2>

              <p className="font-sans text-base md:text-lg text-[#E9D9D0]/90 font-light leading-relaxed mb-8">
                Your wedding day is an eternal chapter in your family's history. Our master bridal consultants work hand-in-hand with you to curate magnificent Kundan, Polki, and jadau suites tailored to your bridal trousseau.
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-[#C6A36B] mt-2 flex-shrink-0" />
                  <p className="text-sm font-light text-[#E9D9D0]">1-on-1 private styling sessions with master bridal designers.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-[#C6A36B] mt-2 flex-shrink-0" />
                  <p className="text-sm font-light text-[#E9D9D0]">Custom necklace length adjustments & matching mathapattis.</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-[#C6A36B] mt-2 flex-shrink-0" />
                  <p className="text-sm font-light text-[#E9D9D0]">Complimentary velvet storage caskets and lifetime maintenance warranty.</p>
                </div>
              </div>

              <button
                onClick={onOpenConsultation}
                className="px-8 py-4 bg-[#C6A36B] text-[#241B19] font-medium uppercase tracking-[0.25em] text-xs hover:bg-[#F8F3EA] transition-all duration-300 shadow-2xl flex items-center space-x-3 group"
              >
                <span>Book Bridal Consultation</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
              </button>
            </motion.div>
          </div>

          {/* Right Campaign Image */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative z-10 aspect-[4/5] overflow-hidden shadow-2xl border border-[#C6A36B]/40"
            >
              <img
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop"
                alt="Aurévya Bridal Campaign"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>

            <div className="absolute -bottom-6 -left-6 w-48 h-48 border border-[#C6A36B]/30 z-0 pointer-events-none hidden md:block" />
          </div>

        </div>
      </div>
    </section>
  );
};
