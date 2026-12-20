import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS, Product } from '../data/jewelleryData';
import { Eye, ShoppingBag, Sparkles, Filter } from 'lucide-react';

interface JewelleryGalleryProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  selectedCollectionFilter: string | null;
  onResetCollectionFilter: () => void;
}

export const JewelleryGallery: React.FC<JewelleryGalleryProps> = ({
  onSelectProduct,
  onAddToCart,
  selectedCollectionFilter,
  onResetCollectionFilter
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Necklaces', 'Kundan & Polki', 'Earrings', 'Bangles & Bracelets', 'Rings'];

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesCollection = !selectedCollectionFilter || product.collection === selectedCollectionFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.material.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.gemstones.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesCollection && matchesSearch;
  });

  return (
    <section id="showcase" className="py-28 bg-[#F8F3EA] text-[#241B19] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#C6A36B]/30 pb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#C6A36B] font-semibold block mb-3">
              Haute Joaillerie Gallery
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-light tracking-wide text-[#35131F]">
              The Masterpiece <span className="italic text-[#C6A36B]">Showcase</span>
            </h2>
          </div>

          {selectedCollectionFilter && (
            <div className="mt-4 md:mt-0 flex items-center space-x-3 bg-[#35131F] text-[#F8F3EA] px-4 py-2 text-xs">
              <span>Collection: <strong className="text-[#C6A36B]">{selectedCollectionFilter}</strong></span>
              <button
                onClick={onResetCollectionFilter}
                className="text-[#C6A36B] hover:text-[#F8F3EA] underline ml-2 uppercase text-[10px] tracking-wider"
              >
                Clear Filter
              </button>
            </div>
          )}
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-all duration-300 font-medium ${
                  activeCategory === cat
                    ? 'bg-[#35131F] text-[#F8F3EA] shadow-lg border border-[#C6A36B]'
                    : 'bg-[#E9D9D0]/50 text-[#241B19] hover:bg-[#C6A36B]/20 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <input
              type="text"
              placeholder="Search gems, gold, pieces..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#E9D9D0]/30 border border-[#C6A36B]/40 px-4 py-2.5 text-xs text-[#241B19] placeholder-[#241B19]/50 focus:outline-none focus:border-[#35131F] transition-colors"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 bg-[#E9D9D0]/20 border border-[#C6A36B]/20">
            <Sparkles size={36} className="mx-auto text-[#C6A36B] mb-4 opacity-60" />
            <p className="font-serif text-2xl text-[#35131F] mb-2">No masterpieces found</p>
            <p className="text-xs text-[#241B19]/70 uppercase tracking-widest mb-6">Try adjusting your filters or search term</p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
                onResetCollectionFilter();
              }}
              className="px-6 py-3 bg-[#35131F] text-[#F8F3EA] text-xs uppercase tracking-widest hover:bg-[#C6A36B] hover:text-[#241B19] transition-all"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatePresence>
              {filteredProducts.map((product: Product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group bg-white border border-[#C6A36B]/20 shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col justify-between overflow-hidden"
                >
                  {/* Image Container */}
                  <div
                    className="relative aspect-[4/5] overflow-hidden bg-[#F8F3EA] cursor-pointer"
                    onClick={() => onSelectProduct(product)}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <img
                      src={product.secondaryImage}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    />

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-1 z-10">
                      {product.isNew && (
                        <span className="bg-[#35131F] text-[#C6A36B] text-[9px] uppercase tracking-widest px-2.5 py-1 font-semibold">
                          New Arrival
                        </span>
                      )}
                      {product.isBestseller && (
                        <span className="bg-[#C6A36B] text-[#241B19] text-[9px] uppercase tracking-widest px-2.5 py-1 font-semibold">
                          Bestseller
                        </span>
                      )}
                      {product.isLimited && (
                        <span className="bg-[#35131F] text-[#F8F3EA] text-[9px] uppercase tracking-widest px-2.5 py-1 font-semibold border border-[#C6A36B]/50">
                          Limited Edition
                        </span>
                      )}
                    </div>

                    {/* Quick View Button Overlay */}
                    <div className="absolute inset-0 bg-[#35131F]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProduct(product);
                        }}
                        className="p-3 bg-[#F8F3EA] text-[#241B19] hover:bg-[#C6A36B] transition-colors shadow-lg rounded-full"
                        title="View Masterpiece Details"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={(e) => onAddToCart(product, e)}
                        className="p-3 bg-[#C6A36B] text-[#241B19] hover:bg-[#F8F3EA] transition-colors shadow-lg rounded-full"
                        title="Add to Shopping Bag"
                      >
                        <ShoppingBag size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.25em] text-[#C6A36B] mb-1 font-medium">
                        {product.collection}
                      </p>
                      <h3
                        onClick={() => onSelectProduct(product)}
                        className="font-serif text-xl text-[#35131F] font-normal hover:text-[#C6A36B] transition-colors cursor-pointer line-clamp-1 mb-2"
                      >
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#241B19]/70 line-clamp-2 font-light mb-4">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#C6A36B]/20 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-[#241B19]/50 block">Investment</span>
                        <span className="font-serif text-lg font-medium text-[#35131F]">{product.formattedPrice}</span>
                      </div>

                      <button
                        onClick={(e) => onAddToCart(product, e)}
                        className="px-4 py-2 bg-[#35131F] text-[#F8F3EA] text-[10px] uppercase tracking-[0.2em] hover:bg-[#C6A36B] hover:text-[#241B19] transition-all duration-300 flex items-center space-x-1.5"
                      >
                        <ShoppingBag size={14} />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};
