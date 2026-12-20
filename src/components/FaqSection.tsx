import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQS } from '../data/jewelleryData';
import { ChevronDown, Sparkles } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-28 bg-[#35131F] text-[#F8F3EA] relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.35em] text-[#C6A36B] font-semibold block mb-3">
            Client Guidance
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-light tracking-wide text-[#F8F3EA] mb-6">
            Frequently Asked <span className="italic text-[#C6A36B]">Questions</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-[#E9D9D0]/80 font-light">
            Everything you need to know about our high jewellery acquisitions, certifications, and private appointments.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-[#241B19] border border-[#C6A36B]/30 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-[#35131F]/50 transition-colors"
                >
                  <span className="font-serif text-xl md:text-2xl text-[#F8F3EA] font-light pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-[#C6A36B] transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-6 pt-0 font-sans text-sm md:text-base text-[#E9D9D0]/80 font-light leading-relaxed border-t border-[#C6A36B]/20 mt-2">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
