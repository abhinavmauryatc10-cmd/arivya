import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS, Product } from '../data/jewelleryData';
import { X, Search, Sparkles } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectProduct }) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');

  const searchResults = query.trim() === '' ? [] : PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.collection.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.gemstones.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-[#35131F]/95 backdrop-blur-xl flex flex-col pt-12 px-6 md:px-12 text-[#F8F3EA]">
        {/* Top Bar */}
        <div className="max-w-4xl mx-auto w-full flex justify-between items-center mb-12">
          <div className="flex items-center space-x-2 text-[#C6A36B]">
            <Sparkles size={18} />
            <span className="text-xs uppercase tracking-[0.3em]">Haute Joaillerie Finder</span>
          </div>
          <button
            onClick={onClose}
            className="p-3 bg-[#241B19] text-[#F8F3EA] hover:text-[#C6A36B] transition-colors rounded-full"
          >
            <X size={24} />
          </button>
        </div>

        {/* Search Input */}
        <div className="max-w-4xl mx-auto w-full mb-12">
          <div className="relative border-b-2 border-[#C6A36B] pb-4 flex items-center">
            <Search size={32} className="text-[#C6A36B] mr-4" />
            <input
              type="text"
              autoFocus
              placeholder="Search necklaces, Polki diamonds, Kundan sets..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent font-serif text-3xl md:text-5xl text-[#F8F3EA] placeholder-[#F8F3EA]/40 focus:outline-none"
            />
          </div>
        </div>

        {/* Results List */}
        <div className="max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-12">
          {query.trim() !== '' && searchResults.length === 0 && (
            <div className="text-center py-12 text-[#E9D9D0]/70">
              <p className="font-serif text-2xl">No masterworks found matching "{query}"</p>
              <p className="text-xs uppercase tracking-widest mt-2">Try searching for Polki, Emerald, Choker, or Bangles</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {searchResults.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="flex items-center space-x-4 bg-[#241B19] border border-[#C6A36B]/30 p-4 cursor-pointer hover:border-[#C6A36B] transition-all group"
              >
                <img src={product.image} alt={product.name} className="w-20 h-24 object-cover" />
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#C6A36B] mb-1">{product.collection}</p>
                  <h4 className="font-serif text-lg text-[#F8F3EA] group-hover:text-[#C6A36B] transition-colors line-clamp-1">
                    {product.name}
                  </h4>
                  <p className="text-sm font-serif text-[#C6A36B] mt-2">{product.formattedPrice}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
};
