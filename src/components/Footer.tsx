import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check } from 'lucide-react';

interface FooterProps {
  onSelectSection: (sectionId: string) => void;
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectSection, onOpenConsultation }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-[#241B19] text-[#F8F3EA] pt-24 pb-12 border-t border-[#C6A36B]/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#C6A36B]/20">
          
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4">
            <div className="mb-6">
              <h2 className="font-serif text-3xl tracking-[0.25em] text-[#F8F3EA] font-light">
                AURÉVYA
              </h2>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#C6A36B] mt-1">
                Jewellery That Becomes Your Legacy.
              </p>
            </div>
            <p className="font-sans text-xs text-[#E9D9D0]/70 font-light leading-relaxed mb-6">
              Where Indian royal heritage meets European haute joaillerie. Bespoke masterworks crafted for generational weddings and royal collections.
            </p>

            <form onSubmit={handleNewsletter} className="space-y-3">
              <label className="block text-[10px] uppercase tracking-[0.25em] text-[#C6A36B] font-semibold">
                Join The Gazette of Aurévya
              </label>
              <div className="flex">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-[#35131F] border border-[#C6A36B]/40 px-4 py-3 text-xs text-[#F8F3EA] placeholder-[#F8F3EA]/40 focus:outline-none focus:border-[#C6A36B] flex-1"
                />
                <button
                  type="submit"
                  className="bg-[#C6A36B] text-[#241B19] px-5 hover:bg-[#F8F3EA] transition-colors flex items-center justify-center"
                >
                  {newsletterSubscribed ? <Check size={16} /> : <ArrowRight size={16} />}
                </button>
              </div>
              {newsletterSubscribed && (
                <p className="text-[10px] text-green-400 uppercase tracking-widest">
                  Thank you for subscribing to the Aurévya chronicle.
                </p>
              )}
            </form>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg text-[#C6A36B] mb-6">Collections</h4>
            <ul className="space-y-3 text-xs uppercase tracking-wider font-light text-[#E9D9D0]/80">
              <li><button onClick={() => onSelectSection('collections')} className="hover:text-[#C6A36B] transition-colors">The Bridal Atelier</button></li>
              <li><button onClick={() => onSelectSection('collections')} className="hover:text-[#C6A36B] transition-colors">Royal Heritage</button></li>
              <li><button onClick={() => onSelectSection('collections')} className="hover:text-[#C6A36B] transition-colors">Everyday Elegance</button></li>
              <li><button onClick={() => onSelectSection('collections')} className="hover:text-[#C6A36B] transition-colors">Diamond Dreams</button></li>
              <li><button onClick={() => onSelectSection('collections')} className="hover:text-[#C6A36B] transition-colors">The Festive Edit</button></li>
            </ul>
          </div>

          {/* Maison & Concierge */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg text-[#C6A36B] mb-6">Maison & Concierge</h4>
            <ul className="space-y-3 text-xs uppercase tracking-wider font-light text-[#E9D9D0]/80">
              <li><button onClick={onOpenConsultation} className="hover:text-[#C6A36B] transition-colors">Book Private Viewing</button></li>
              <li><button onClick={() => onSelectSection('craft')} className="hover:text-[#C6A36B] transition-colors">Art of Craftsmanship</button></li>
              <li><a href="#atelier" onClick={() => onSelectSection('bridal')} className="hover:text-[#C6A36B] transition-colors">Bridal Trousseau Guide</a></li>
              <li><span className="text-[#F8F3EA]/50">GIA & SGL Certifications</span></li>
              <li><span className="text-[#F8F3EA]/50">Lifetime Warranty</span></li>
            </ul>
          </div>

          {/* Ateliers & Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg text-[#C6A36B] mb-6">Flagship Ateliers</h4>
            <div className="space-y-4 text-xs font-light text-[#E9D9D0]/80">
              <div>
                <strong className="text-[#F8F3EA] uppercase tracking-wider block mb-1">Mumbai Flagship</strong>
                <p>Altamount Road, Cumballa Hill, Mumbai, Maharashtra 400026</p>
              </div>
              <div>
                <strong className="text-[#F8F3EA] uppercase tracking-wider block mb-1">New Delhi Atelier</strong>
                <p>Golf Links, Dr Zakir Hussain Marg, New Delhi, Delhi 110003</p>
              </div>
              <div className="pt-2">
                <p className="text-[#C6A36B]">concierge@aurevya.com</p>
                <p className="text-[#C6A36B]">+91 (022) 6988 2400</p>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.25em] text-[#E9D9D0]/50">
          <p>© {new Date().getFullYear()} AURÉVYA Haute Joaillerie. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-[#C6A36B] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#C6A36B] cursor-pointer">Terms of Legacy</span>
            <span className="hover:text-[#C6A36B] cursor-pointer">Authentication Portal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
