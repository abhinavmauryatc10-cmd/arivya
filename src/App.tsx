import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorldOfAurevya } from './components/WorldOfAurevya';
import { CollectionsSection } from './components/CollectionsSection';
import { JewelleryGallery } from './components/JewelleryGallery';
import { CraftsmanshipTimeline } from './components/CraftsmanshipTimeline';
import { BridalExperience } from './components/BridalExperience';
import { FestiveCampaign } from './components/FestiveCampaign';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { ConsultationModal } from './components/ConsultationModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { Product } from './data/jewelleryData';
import confetti from 'canvas-confetti';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: {
        id: 'aur-01',
        name: 'The Maharani Uncut Polki Necklace',
        collection: 'The Bridal Atelier',
        category: 'Kundan & Polki',
        price: 1850000,
        formattedPrice: '₹18,50,000',
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop',
        secondaryImage: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop',
        description: 'An architectural marvel featuring 42 carats of syndicate uncut Polki diamonds.',
        material: '22K Hallmarked Yellow Gold',
        gemstones: 'Uncut Polki Diamonds (42ct), Zambian Emeralds',
        weight: '148.5 grams',
        certification: 'GIA Certified'
      },
      quantity: 1
    }
  ]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCollectionFilter, setSelectedCollectionFilter] = useState<string | null>(null);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleAddToCart = (
    product: Product,
    quantityOrEvent: number | React.MouseEvent = 1,
    maybeEvent?: React.MouseEvent
  ) => {
    let quantity = 1;
    let e: React.MouseEvent | undefined = undefined;

    if (typeof quantityOrEvent === 'number') {
      quantity = quantityOrEvent;
      e = maybeEvent;
    } else {
      e = quantityOrEvent;
    }

    if (e) e.stopPropagation();

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity }];
      }
    });

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#C6A36B', '#35131F', '#F8F3EA']
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSelectCollection = (collectionTitle: string) => {
    setSelectedCollectionFilter(collectionTitle);
    const showcaseElement = document.getElementById('showcase');
    if (showcaseElement) {
      showcaseElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F3EA] text-[#241B19] selection:bg-[#C6A36B] selection:text-[#241B19]">
      {/* Navigation */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenConsultation={() => setIsConsultationOpen(true)}
        onSelectSection={handleSelectSection}
      />

      {/* Hero Section */}
      <Hero
        onExploreClick={() => handleSelectSection('collections')}
        onDiscoverWorldClick={() => handleSelectSection('craft')}
      />

      {/* World of Aurévya */}
      <WorldOfAurevya />

      {/* Collections Section */}
      <CollectionsSection onSelectCollection={handleSelectCollection} />

      {/* Interactive Jewellery Showcase */}
      <JewelleryGallery
        onSelectProduct={(product) => setSelectedProduct(product)}
        onAddToCart={handleAddToCart}
        selectedCollectionFilter={selectedCollectionFilter}
        onResetCollectionFilter={() => setSelectedCollectionFilter(null)}
      />

      {/* Art of Craftsmanship */}
      <CraftsmanshipTimeline />

      {/* Bridal Experience */}
      <BridalExperience onOpenConsultation={() => setIsConsultationOpen(true)} />

      {/* Festive Campaign */}
      <FestiveCampaign onExploreCollection={handleSelectCollection} />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* FAQs */}
      <FaqSection />

      {/* Footer */}
      <Footer
        onSelectSection={handleSelectSection}
        onOpenConsultation={() => setIsConsultationOpen(true)}
      />

      {/* Modals & Drawers */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(product) => setSelectedProduct(product)}
      />
    </div>
  );
}
