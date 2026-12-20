import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../data/jewelleryData';
import { X, ShoppingBag, Trash2, ShieldCheck, Sparkles, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  if (!isOpen) return null;

  const [giftWrapping, setGiftWrapping] = useState(true);
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const giftWrapFee = giftWrapping ? 5000 : 0;
  const total = subtotal + giftWrapFee;

  const handleCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => {
      setCheckingOut(false);
      setCheckoutComplete(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#C6A36B', '#35131F', '#F8F3EA']
      });
    }, 1500);
  };

  const handleFinishOrder = () => {
    setCheckoutComplete(false);
    onClearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-[#241B19]/80 backdrop-blur-sm flex justify-end">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'tween', duration: 0.4 }}
          className="w-full max-w-md bg-[#F8F3EA] text-[#241B19] h-full shadow-2xl flex flex-col justify-between border-l border-[#C6A36B]/40"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#C6A36B]/30 flex items-center justify-between bg-[#35131F] text-[#F8F3EA]">
            <div className="flex items-center space-x-2">
              <ShoppingBag size={20} className="text-[#C6A36B]" />
              <h2 className="font-serif text-xl tracking-wider">Your Shopping Bag</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:text-[#C6A36B] transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Checkout Success View */}
          {checkoutComplete ? (
            <div className="p-8 text-center my-auto flex flex-col items-center">
              <div className="w-16 h-16 bg-[#35131F] text-[#C6A36B] rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={32} />
              </div>
              <h3 className="font-serif text-3xl text-[#35131F] mb-4">
                Order Placed Successfully
              </h3>
              <p className="font-sans text-sm text-[#241B19]/80 font-light mb-8">
                Your high jewellery masterworks have been reserved. Our VIP concierge will contact you regarding secure armored delivery and velvet presentation caskets.
              </p>
              <button
                onClick={handleFinishOrder}
                className="px-8 py-3 bg-[#35131F] text-[#F8F3EA] uppercase tracking-widest text-xs hover:bg-[#C6A36B] hover:text-[#241B19] transition-all"
              >
                Continue Exploring Aurévya
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="text-center py-20 text-[#241B19]/60">
                    <ShoppingBag size={48} className="mx-auto mb-4 text-[#C6A36B] opacity-50" />
                    <p className="font-serif text-xl text-[#35131F] mb-2">Your bag is empty</p>
                    <p className="text-xs uppercase tracking-widest">Explore our collections to add masterworks.</p>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex space-x-4 bg-white p-4 border border-[#C6A36B]/20 shadow-sm relative group"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-24 object-cover flex-shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="font-serif text-base text-[#35131F] font-medium line-clamp-1 pr-4">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => onRemoveItem(item.product.id)}
                              className="text-[#241B19]/40 hover:text-[#35131F] transition-colors"
                              title="Remove item"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <p className="text-[10px] text-[#C6A36B] uppercase tracking-widest mt-0.5">
                            {item.product.collection}
                          </p>
                        </div>

                        <div className="flex justify-between items-center mt-4">
                          {/* Quantity control */}
                          <div className="flex items-center border border-[#C6A36B]/40 text-xs">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, -1)}
                              className="px-2.5 py-1 text-[#35131F] hover:bg-[#E9D9D0]/50"
                            >
                              -
                            </button>
                            <span className="px-3 py-1 font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, 1)}
                              className="px-2.5 py-1 text-[#35131F] hover:bg-[#E9D9D0]/50"
                            >
                              +
                            </button>
                          </div>

                          <span className="font-serif text-sm font-medium text-[#35131F]">
                            ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Footer */}
              {cartItems.length > 0 && (
                <div className="p-6 bg-white border-t border-[#C6A36B]/30 space-y-4">
                  {/* Gift Wrapping Toggle */}
                  <div className="flex items-center justify-between bg-[#F8F3EA] p-3 border border-[#C6A36B]/30 text-xs">
                    <div className="flex items-center space-x-2">
                      <Sparkles size={16} className="text-[#C6A36B]" />
                      <span className="font-medium text-[#35131F]">Royal Velvet Presentation Casket</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={giftWrapping}
                      onChange={(e) => setGiftWrapping(e.target.checked)}
                      className="accent-[#C6A36B] w-4 h-4 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-[#241B19]/75">
                      <span>Subtotal</span>
                      <span className="font-serif font-medium text-[#35131F]">₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    {giftWrapping && (
                      <div className="flex justify-between text-[#241B19]/75">
                        <span>Velvet Casket & Insurance</span>
                        <span className="font-serif font-medium text-[#35131F]">₹5,000</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#241B19]/75">
                      <span>Armored Insured Shipping</span>
                      <span className="font-semibold text-green-700 uppercase">Complimentary</span>
                    </div>
                    <div className="flex justify-between text-base font-semibold text-[#35131F] pt-2 border-t border-[#C6A36B]/30">
                      <span>Total Investment</span>
                      <span className="font-serif text-xl text-[#C6A36B]">₹{total.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    disabled={checkingOut}
                    className="w-full py-4 bg-[#35131F] text-[#F8F3EA] uppercase tracking-[0.25em] text-xs font-semibold hover:bg-[#C6A36B] hover:text-[#241B19] transition-all duration-300 shadow-xl flex items-center justify-center space-x-2"
                  >
                    {checkingOut ? (
                      <span>Processing Secure Reservation...</span>
                    ) : (
                      <>
                        <ShieldCheck size={16} />
                        <span>Proceed to Secure Checkout</span>
                      </>
                    )}
                  </button>

                  <p className="text-[9px] uppercase tracking-widest text-center text-[#241B19]/50">
                    Encrypted Bank-Grade Security • GIA Authenticated
                  </p>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
