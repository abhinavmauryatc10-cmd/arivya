export interface Product {
  id: string;
  name: string;
  collection: string;
  category: 'Necklaces' | 'Kundan & Polki' | 'Earrings' | 'Bangles & Bracelets' | 'Rings';
  price: number;
  formattedPrice: string;
  image: string;
  secondaryImage: string;
  description: string;
  material: string;
  gemstones: string;
  weight: string;
  certification: string;
  isNew?: boolean;
  isBestseller?: boolean;
  isLimited?: boolean;
}

export interface CollectionInfo {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  itemCount: number;
  slug: string;
}

export const COLLECTIONS: CollectionInfo[] = [
  {
    id: 'bridal',
    title: 'The Bridal Atelier',
    subtitle: 'Royal Heirloom Sets',
    description: 'Bespoke bridal masterworks designed for generational weddings. Crafted with uncut Polki, syndicate diamonds, and 22K yellow gold.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop',
    itemCount: 18,
    slug: 'bridal-atelier'
  },
  {
    id: 'heritage',
    title: 'Royal Heritage',
    subtitle: 'Nizam & Mughal Lineage',
    description: 'Inspired by the royal courts of Jaipur and Hyderabad. Featuring traditional Jadau work, emerald beads, and Basra pearls.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop',
    itemCount: 14,
    slug: 'royal-heritage'
  },
  {
    id: 'everyday',
    title: 'Everyday Elegance',
    subtitle: 'Modern Minimalist Luxury',
    description: 'Sophisticated 18K gold pieces designed for the modern connoisseur. Effortless transitions from daytime boardroom to evening galas.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop',
    itemCount: 24,
    slug: 'everyday-elegance'
  },
  {
    id: 'diamonds',
    title: 'Diamond Dreams',
    subtitle: 'Haute Joaillerie Sparkle',
    description: 'Internally flawless VVS diamonds set in platinum and 18K white gold. Masterpieces of light, symmetry, and architectural precision.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop',
    itemCount: 16,
    slug: 'diamond-dreams'
  },
  {
    id: 'gold',
    title: 'The Gold Collection',
    subtitle: '22K Temple & Filigree',
    description: 'Sculptural pure gold masterpieces celebrating ancient Indian temple motifs, Nakshi work, and gossamer-fine filigree.',
    image: 'https://images.unsplash.com/photo-1611591483241-729910d512a2?q=80&w=1200&auto=format&fit=crop',
    itemCount: 20,
    slug: 'the-gold-collection'
  },
  {
    id: 'festive',
    title: 'The Festive Edit',
    subtitle: 'Diwali & Gala Nocturne',
    description: 'Dramatic jewel-toned ruby, emerald, and polki creations crafted for unforgettable celebrations and red-carpet entrances.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop',
    itemCount: 12,
    slug: 'festive-edit'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'aur-01',
    name: 'The Maharani Uncut Polki Necklace',
    collection: 'The Bridal Atelier',
    category: 'Kundan & Polki',
    price: 1850000,
    formattedPrice: '₹18,50,000',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop',
    description: 'An architectural marvel featuring 42 carats of syndicate uncut Polki diamonds, surrounded by delicate meenakari enamel work in 22K hallmarked yellow gold with Zambian emerald drops.',
    material: '22K Hallmarked Yellow Gold',
    gemstones: 'Uncut Polki Diamonds (42ct), Zambian Emeralds, Seed Pearls',
    weight: '148.5 grams',
    certification: 'GIA Certified & SGL Hallmark',
    isNew: true,
    isBestseller: true
  },
  {
    id: 'aur-02',
    name: 'Nizam Royal Jadau Choker Set',
    collection: 'Royal Heritage',
    category: 'Necklaces',
    price: 1240000,
    formattedPrice: '₹12,40,000',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop',
    description: 'Handcrafted by master artisans in Jaipur using the reverse-glass Kundan technique. A breathtaking statement piece complete with matching Jhumka earrings.',
    material: '22K Antique Finish Gold',
    gemstones: 'Kundan Polki, Natural Rubies, Baroque Pearls',
    weight: '112.0 grams',
    certification: 'SGL Hallmark',
    isBestseller: true
  },
  {
    id: 'aur-03',
    name: 'Solitaire Cascade Diamond Earrings',
    collection: 'Diamond Dreams',
    category: 'Earrings',
    price: 750000,
    formattedPrice: '₹7,50,000',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop',
    description: 'Cascading pear-cut and round brilliant diamonds set in high-polish 18K white gold. Designed to catch every flicker of candlelight.',
    material: '18K White Gold & Platinum',
    gemstones: 'VVS E-Color Brilliant & Pear Diamonds (8.4ct total)',
    weight: '24.2 grams',
    certification: 'GIA Certified',
    isNew: true
  },
  {
    id: 'aur-04',
    name: 'Imperial Navratna Gold Bangles (Set of 4)',
    collection: 'The Gold Collection',
    category: 'Bangles & Bracelets',
    price: 540000,
    formattedPrice: '₹5,40,000',
    image: 'https://images.unsplash.com/photo-1611591483241-729910d512a2?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop',
    description: 'Traditional royal bangles encrusted with the nine sacred gems (Navratna) in pure 22K gold with intricate Nakshi floral engravings.',
    material: '22K Solid Yellow Gold',
    gemstones: 'Ruby, Emerald, Sapphire, Yellow Sapphire, Diamond, Coral, Pearl, Hessonite, Cat\'s Eye',
    weight: '96.0 grams',
    certification: 'BIS Hallmarked',
    isBestseller: true
  },
  {
    id: 'aur-05',
    name: 'The Empress Emerald Ring',
    collection: 'The Festive Edit',
    category: 'Rings',
    price: 920000,
    formattedPrice: '₹9,20,000',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=1000&auto=format&fit=crop',
    description: 'A mesmerizing 6.5-carat Colombian emerald flanked by trapezoid diamond side stones in a custom platinum setting.',
    material: 'Platinum 950',
    gemstones: 'No-Oil Colombian Emerald (6.5ct), Side Diamonds (1.8ct)',
    weight: '14.5 grams',
    certification: 'Gubelin & GIA Certified',
    isLimited: true
  },
  {
    id: 'aur-06',
    name: 'Chandbalis of Jaipur Pearl Drops',
    collection: 'Royal Heritage',
    category: 'Earrings',
    price: 480000,
    formattedPrice: '₹4,80,000',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop',
    description: 'Exquisite crescent moon earrings featuring delicate seed pearl clusters and ruby-studded floral motifs.',
    material: '22K Yellow Gold',
    gemstones: 'Natural Basra Pearls, Burmese Rubies',
    weight: '38.0 grams',
    certification: 'BIS Hallmarked',
    isNew: true
  },
  {
    id: 'aur-07',
    name: 'Aurelia Minimalist Diamond Band',
    collection: 'Everyday Elegance',
    category: 'Rings',
    price: 185000,
    formattedPrice: '₹1,85,000',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop',
    description: 'Seamless eternity band featuring precision hand-set round brilliant diamonds in 18K rose gold.',
    material: '18K Rose Gold',
    gemstones: 'VS Diamonds (1.2ct)',
    weight: '5.2 grams',
    certification: 'GIA Certified'
  },
  {
    id: 'aur-08',
    name: 'Royal Udaipur Hathphool Bracelet',
    collection: 'The Bridal Atelier',
    category: 'Bangles & Bracelets',
    price: 1450000,
    formattedPrice: '₹14,50,000',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop',
    description: 'A masterwork of hand jewellery connecting a regal bracelet to a delicate finger ring with intricate filigree chains and polki floral clusters.',
    material: '22K Yellow Gold',
    gemstones: 'Polki Diamonds, Tourmaline beads',
    weight: '88.4 grams',
    certification: 'SGL Hallmark',
    isLimited: true
  }
];

export const CRAFTSMANSHIP_STAGES = [
  {
    id: '01',
    title: 'The Inspiration',
    subtitle: 'Royal Archives & Nature',
    description: 'Every AURÉVYA creation begins in our design studio in Jaipur, drawing inspiration from 18th-century Mughal manuscripts, royal palace architecture, and the geometry of Indian flora.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '02',
    title: 'The Sketch',
    subtitle: 'Gouache & Vellum Artistry',
    description: 'Master designers meticulously hand-paint each concept on vellum using traditional gouache pigments to establish exact stone proportions and light refractions.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '03',
    title: 'The Art of Craft',
    subtitle: 'Centuries-Old Karigar Mastery',
    description: 'Passed down through generations, our master karigars hammer, chase, and repoussé 22K gold using ancient tools, ensuring no two pieces are ever identical.',
    image: 'https://images.unsplash.com/photo-1611591483241-729910d512a2?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '04',
    title: 'The Setting',
    subtitle: 'Precision Polki & Gem Placement',
    description: 'Gemmologists hand-select conflict-free diamonds and precious gemstones, securing them using traditional Kundan (pure 24K gold foil) or micro-prong settings.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '05',
    title: 'The Final Masterpiece',
    subtitle: 'An Heirloom for Generations',
    description: 'Following rigorous quality inspections and GIA/SGL certification, each creation is nestled inside a hand-stitched velvet presentation casket ready to become your family legacy.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1000&auto=format&fit=crop'
  }
];

export const TESTIMONIALS = [
  {
    quote: "AURÉVYA crafted the bridal set for my wedding in Udaipur. Wearing their uncut Polki choker felt like wearing centuries of Indian royalty. It is truly an heirloom.",
    author: "Princess Mrinalini Singh",
    role: "Bride & Philanthropist",
    location: "Jaipur & London"
  },
  {
    quote: "The level of detail in the Meenakari enamel work and stone clarity rivals the finest high-jewellery houses in Paris and Geneva. Unrivaled craftsmanship.",
    author: "Aarav Mehta",
    role: "Collector & Art Patron",
    location: "Mumbai"
  },
  {
    quote: "From our private virtual consultation to the velvet-lined delivery box, AURÉVYA provides an unmatched level of intimacy and luxury service.",
    author: "Dr. Alistair & Natasha Vance",
    role: "Private Collectors",
    location: "New York & Zurich"
  }
];

export const FAQS = [
  {
    question: "How do I schedule a private bridal consultation?",
    answer: "You may book an exclusive 1-on-1 private viewing either at our flagship ateliers in Mumbai and New Delhi or via a secure high-definition virtual consultation with our senior bridal stylists."
  },
  {
    question: "Are all AURÉVYA gemstones ethically sourced and certified?",
    answer: "Yes. Every diamond and precious gemstone is 100% conflict-free, adhering strictly to the Kimberley Process. All major creations are accompanied by GIA, SGL, or Gubelin certificates of authenticity."
  },
  {
    question: "Can I commission a bespoke custom heirloom piece?",
    answer: "Indeed. Our bespoke commission service allows you to collaborate directly with our master designers and gemmologists to create a one-of-a-kind piece tailored to your family legacy."
  },
  {
    question: "What is your shipping and insurance policy?",
    answer: "All AURÉVYA high jewellery shipments are fully insured, transported via armored secure courier, and require signature verification upon delivery in custom velvet caskets."
  }
];
