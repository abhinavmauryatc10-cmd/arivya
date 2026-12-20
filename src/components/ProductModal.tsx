import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../data/jewelleryData';
import { X, ShoppingBag, Heart, ShieldCheck, Sparkles, Award, Ruler, Check } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, e: React.MouseEvent) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  const [activeImage, setActiveImage] = useState<string>(product.image);
  const [quantity, setQuantity] = useState<number>(1);
  const [isWishlisted, setIsWishlisted] = useState<boolean>(false);
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);

  const handleAdd = (e: React.MouseEvent) => {
    onAddToCart(product, quantity, e);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#241B19]/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-5xl bg-[#F8F3EA] text-[#241B19] shadow-2xl overflow-hidden border border-[#C6A36B]/40 my-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 bg-[#35131F] text-[#F8F3EA] hover:bg-[#C6A36B] hover:text-[#241B19] transition-colors rounded-full shadow-lg"
            aria-label="Close Modal"
          >
            <X size={20} />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left: Product Imagery & Thumbnails */}
            <div className="lg:col-span-6 bg-[#241B19] p-8 flex flex-col justify-between relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-none shadow-2xl">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  src={activeImage}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute top-4 left-4 bg-[#35131F] text-[#C6A36B] text-[10px] uppercase tracking-widest px-3 py-1 font-semibold">
                  {product.collection}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="flex space-x-4 mt-6">
                {[product.image, product.secondaryImage].map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`relative w-20 h-20 overflow-hidden border-2 transition-all ${
                      activeImage === img ? 'border-[#C6A36B]' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Details & Purchase Form */}
            <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
              <div>
                <div className="flex items-center space-x-2 text-[#C6A36B] text-xs uppercase tracking-[0.25em] mb-2">
                  <Sparkles size={14} />
                  <span>{product.category}</span>
                </div>

                <h2 className="font-serif text-3xl md:text-4xl text-[#35131F] font-normal mb-3">
                  {product.name}
                </h2>

                <p className="font-serif text-2xl text-[#C6A36B] font-medium mb-6">
                  {product.formattedPrice}
                </p>

                <p className="font-sans text-sm text-[#241B19]/80 font-light leading-relaxed mb-8">
                  {product.description}
                </p>

                {/* Specifications Grid */}
                <div className="space-y-4 py-6 border-y border-[#C6A36B]/30 mb-8 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#241B19]/60 uppercase tracking-widest">Material</span>
                    <span className="font-semibold text-[#35131F]">{product.material}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#241B19]/60 uppercase tracking-widest">Gemstones</span>
                    <span className="font-semibold text-[#35131F] text-right max-w-[220px]">{product.gemstones}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#241B19]/60 uppercase tracking-widest">Gross Weight</span>
                    <span className="font-semibold text-[#35131F]">{product.weight}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#241B19]/60 uppercase tracking-widest">Certification</span>
                    <span className="font-semibold text-[#35131F] flex items-center space-x-1">
                      <ShieldCheck size={14} className="text-[#C6A36B]" />
                      <span>{product.certification}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-4 pt-4">
                <div className="flex items-center space-x-4">
                  {/* Quantity selector */}
                  <div className="flex items-center border border-[#C6A36B]/50 bg-white">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-3 text-[#35131F] hover:bg-[#E9D9D0]/50 transition-colors"
                    >
                      -
                    </button>
                    <span className="px-4 py-3 font-semibold text-sm">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-3 text-[#35131F] hover:bg-[#E9D9D0]/50 transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Bag Button */}
                  <button
                    onClick={handleAdd}
                    className={`flex-1 py-3.5 px-6 uppercase tracking-[0.25em] text-xs font-semibold flex items-center justify-center space-x-2 transition-all duration-300 shadow-xl ${
                      addedSuccess
                        ? 'bg-green-800 text-white'
                        : 'bg-[#35131F] text-[#F8F3EA] hover:bg-[#C6A36B] hover:text-[#241B19]'
                    }`}
                  >
                    {addedSuccess ? (
                      <>
                        <Check size={16} />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={16} />
                        <span>Add to Shopping Bag</span>
                      </>
                    )}
                  </button>

                  {/* Wishlist Toggle */}
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`p-3.5 border transition-all ${
                      isWishlisted
                        ? 'bg-[#35131F] border-[#35131F] text-[#C6A36B]'
                        : 'border-[#C6A36B]/50 text-[#35131F] hover:bg-[#C6A36B]/20'
                    }`}
                    title="Add to Wishlist"
                  >
                    <Heart size={20} fill={isWishlisted ? '#C6A36B' : 'none'} />
                  </button>
                </div>

                <p className="text-[10px] text-center text-[#241B19]/60 uppercase tracking-widest pt-2">
                  Complimentary Insured Worldwide Shipping & Velvet Casket Presentation
                </p>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
