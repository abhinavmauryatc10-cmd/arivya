import React, { useState, useEffect } from 'react';
import { Search, User, ShoppingBag, Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenConsultation: () => void;
  onSelectSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenConsultation,
  onSelectSection
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collections', id: 'collections' },
    { name: 'Bridal Atelier', id: 'bridal' },
    { name: 'High Jewellery', id: 'showcase' },
    { name: 'Craftsmanship', id: 'craft' },
    { name: 'The Festive Edit', id: 'festive' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#35131F]/95 backdrop-blur-md py-4 shadow-xl text-[#F8F3EA]'
            : 'bg-gradient-to-b from-[#241B19]/80 via-[#241B19]/40 to-transparent py-6 text-[#F8F3EA]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#C6A36B] hover:text-[#F8F3EA] transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-[0.2em] font-medium">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onSelectSection(link.id)}
                className="hover:text-[#C6A36B] transition-colors relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C6A36B] transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* Logo */}
          <div
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer text-center group"
          >
            <h1 className="font-serif text-3xl md:text-4xl tracking-[0.25em] text-[#F8F3EA] group-hover:text-[#C6A36B] transition-colors font-light">
              AURÉVYA
            </h1>
            <p className="text-[9px] uppercase tracking-[0.4em] text-[#C6A36B] mt-0.5">
              Haute Joaillerie
            </p>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-6">
            <button
              onClick={onOpenSearch}
              className="text-[#F8F3EA] hover:text-[#C6A36B] transition-colors flex items-center space-x-2"
              title="Search"
            >
              <Search size={20} />
              <span className="hidden lg:inline text-xs uppercase tracking-widest">Search</span>
            </button>

            <button
              onClick={onOpenConsultation}
              className="hidden xl:flex items-center space-x-1.5 text-xs uppercase tracking-widest bg-[#C6A36B]/20 border border-[#C6A36B]/50 px-4 py-2 rounded-full text-[#F8F3EA] hover:bg-[#C6A36B] hover:text-[#241B19] transition-all duration-300"
            >
              <Sparkles size={14} />
              <span>Private Viewing</span>
            </button>

            <button
              onClick={onOpenCart}
              className="relative text-[#F8F3EA] hover:text-[#C6A36B] transition-colors flex items-center"
              aria-label="Shopping Bag"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#C6A36B] text-[#241B19] font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#35131F]/98 backdrop-blur-xl pt-28 px-8 flex flex-col justify-between pb-12 md:hidden animate-fadeIn text-[#F8F3EA]">
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectSection(link.id);
                }}
                className="text-left font-serif text-2xl tracking-widest text-[#F8F3EA] hover:text-[#C6A36B] transition-colors border-b border-[#C6A36B]/20 pb-4"
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="flex items-center justify-center space-x-2 w-full py-3.5 bg-[#C6A36B] text-[#241B19] font-semibold uppercase tracking-widest text-xs rounded-none shadow-lg mt-4"
            >
              <Sparkles size={16} />
              <span>Book Private Consultation</span>
            </button>
          </div>

          <div className="text-center pt-8 border-t border-[#C6A36B]/20">
            <p className="font-serif text-lg tracking-widest text-[#C6A36B]">AURÉVYA</p>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#F8F3EA]/70 mt-1">
              Jewellery That Becomes Your Legacy.
            </p>
          </div>
        </div>
      )}
    </>
  );
};
