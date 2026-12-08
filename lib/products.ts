import type { Product, GalleryItem } from '@/types';

export const PRODUCTS: Product[] = [
  // ── One-Layer Cakes ────────────────────────────────────────────────────────
  {
    id: 'ol-1', name: 'Vanilla Bloom', category: 'one-layer',
    description: 'Soft vanilla sponge with buttercream or whipped cream icing. Available same day.',
    priceLabel: 'From ₦8,500', basePrice: 8500,
    image: '/images/cake-vanilla.jpg',
    badge: 'Same Day', badgeColor: 'green', inStock: true, featured: true, sortOrder: 1,
  },
  {
    id: 'ol-2', name: 'Chocolate Fudge', category: 'one-layer',
    description: 'Moist dark chocolate sponge with buttercream or whipped cream icing.',
    priceLabel: 'From ₦9,500', basePrice: 9500,
    image: '/images/cake-chocolate.jpg',
    badge: 'Same Day', badgeColor: 'green', inStock: true, featured: true, sortOrder: 2,
  },
  {
    id: 'ol-3', name: 'Red Velvet', category: 'one-layer',
    description: 'Red velvet sponge with cream cheese frosting.',
    priceLabel: 'From ₦9,000', basePrice: 9000,
    image: '/images/cake-redvelvet.jpg',
    badge: 'Same Day', badgeColor: 'green', inStock: true, featured: true, sortOrder: 3,
  },
  {
    id: 'ol-4', name: 'Carrot Cake', category: 'one-layer',
    description: 'Spiced carrot sponge with a hint of cinnamon and cream cheese frosting.',
    priceLabel: 'From ₦11,000', basePrice: 11000,
    image: '/images/cake-carrot.jpg',
    badge: 'Same Day', badgeColor: 'green', inStock: false, featured: false, sortOrder: 4,
  },

  // ── Bigger / Custom Cakes ─────────────────────────────────────────────────
  {
    id: 'bc-1', name: 'Chocolate Drip', category: 'bigger-cakes',
    description: 'Smooth tiers finished with chocolate ganache drips. 6″ to 12″.',
    priceLabel: 'From ₦22,000', basePrice: 22000,
    image: '/images/cake-drip.jpg',
    badge: 'Popular', badgeColor: 'rose', inStock: true, featured: true, sortOrder: 1,
  },
  {
    id: 'bc-2', name: 'Wafer Paper Cake', category: 'bigger-cakes',
    description: 'Decorated with wafer paper flowers. Good for weddings, anniversaries and big birthdays.',
    priceLabel: 'From ₦25,000', basePrice: 25000,
    image: '/images/cake-wafer.jpg',
    inStock: true, featured: false, sortOrder: 2,
  },
  {
    id: 'bc-3', name: 'Ombré Cake', category: 'bigger-cakes',
    description: 'Icing that fades from one colour to another, in pastel or bold shades.',
    priceLabel: 'From ₦20,000', basePrice: 20000,
    image: '/images/cake-ombre.jpg',
    inStock: true, featured: true, sortOrder: 3,
  },
  {
    id: 'bc-4', name: 'Picture / Photo Cake', category: 'bigger-cakes',
    description: 'Your photo printed on an edible sheet. Perfect for birthdays and milestones.',
    priceLabel: 'From ₦28,000', basePrice: 28000,
    image: '/images/cake-photo.jpg',
    badge: 'Trending', badgeColor: 'mauve', inStock: true, featured: false, sortOrder: 4,
  },
  {
    id: 'bc-5', name: 'Leopard Print Cake', category: 'bigger-cakes',
    description: 'Leopard print design in the colours of your choice.',
    priceLabel: 'From ₦24,000', basePrice: 24000,
    image: '/images/cake-custom.jpg',
    inStock: true, featured: false, sortOrder: 5,
  },

  // ── Pastries ──────────────────────────────────────────────────────────────
  {
    id: 'pa-1', name: 'Meat Pies', category: 'pastries',
    description: 'Flaky pastry filled with seasoned minced meat and vegetables.',
    priceLabel: '₦5,000 (10pcs)', unitPrice: 5000, image: '/images/pastry-meatpie.jpg',
    moq: 'MOQ: 10 pieces',
    badge: 'Same Day', badgeColor: 'green', inStock: true, featured: true, sortOrder: 1,
  },
  {
    id: 'pa-2', name: 'Chicken Pie', category: 'pastries',
    description: 'Chicken filling in a buttery crust.',
    priceLabel: 'From ₦600', image: '/images/pastry-chickenpie.jpg',
    inStock: true, featured: false, sortOrder: 2,
  },
  {
    id: 'pa-3', name: 'Sausage Rolls', category: 'pastries',
    description: 'Golden pastry rolls with spiced sausage filling.',
    priceLabel: '₦4,500 (10pcs)', unitPrice: 4500, image: '/images/pastry-sausageroll.jpg', moq: 'MOQ: 10 pieces',
    badge: 'Popular', badgeColor: 'rose', inStock: true, featured: true, sortOrder: 3,
  },
  {
    id: 'pa-4', name: 'Donuts', category: 'pastries',
    description: 'Soft doughnuts, sugar-dusted or filled with jam and cream.',
    priceLabel: '₦3,500 (6pcs)', unitPrice: 3500, image: '/images/pastry-donuts.jpg',
    moq: 'MOQ: 6 pieces',
    inStock: true, featured: false, sortOrder: 4,
  },
  {
    id: 'pa-5', name: 'Cinnamon Rolls', category: 'pastries',
    description: 'Soft rolls swirled with cinnamon sugar and topped with vanilla glaze.',
    priceLabel: '₦6,000 (10pcs)', unitPrice: 6000, image: '/images/pastry-cinnamon.jpg',
    moq: 'MOQ: 10 pieces',
    badge: 'New', badgeColor: 'mauve', inStock: true, featured: true, sortOrder: 5,
  },
  {
    id: 'pa-6', name: 'Brownies', category: 'pastries',
    description: 'Fudgy chocolate brownies with a crinkly top.',
    priceLabel: 'From ₦1,500', image: '/images/pastry-brownies.jpg',
    inStock: true, featured: false, sortOrder: 6,
  },
  {
    id: 'pa-7', name: 'Sandwiches', category: 'pastries',
    description: 'Made fresh each morning. Good for breakfast or a quick snack.',
    priceLabel: 'From ₦1,200', image: '/images/pastry-sandwich.jpg',
    inStock: true, featured: false, sortOrder: 7,
  },
  {
    id: 'pa-8', name: 'Pastry Gift Box', category: 'pastries',
    description: 'A mix of our pastries packed in a gift box.',
    priceLabel: 'From ₦12,000', image: '/images/pastry-giftbox.jpg',
    badge: 'Gift', badgeColor: 'rose', inStock: true, featured: false, sortOrder: 8,
  },

  // ── Small Chops ───────────────────────────────────────────────────────────
  {
    id: 'sc-1', name: 'Starter Pack', category: 'small-chops',
    description: 'For 10–20 guests. Puff puff, spring rolls, samosa and more.',
    priceLabel: 'From ₦15,000', image: '/images/smallchops-starter.jpg',
    inStock: true, featured: false, sortOrder: 1,
  },
  {
    id: 'sc-2', name: 'Party Pack', category: 'small-chops',
    description: 'For 30–50 guests. Full variety combo with serving trays included.',
    priceLabel: 'From ₦35,000', image: '/images/smallchops-party.jpg',
    badge: 'Popular', badgeColor: 'rose', inStock: true, featured: false, sortOrder: 2,
  },
  {
    id: 'sc-3', name: 'Premium Event', category: 'small-chops',
    description: '100+ guests. Full buffet spread with dedicated service.',
    priceLabel: 'Custom Pricing', image: '/images/smallchops-premium.jpg',
    inStock: true, featured: false, sortOrder: 3,
  },

  // ── Daily Treats ──────────────────────────────────────────────────────────
  {
    id: 'dt-1', name: 'Cake Slices', category: 'daily-treats',
    description: 'Big slices of our cakes, available every day.',
    priceLabel: 'From ₦1,500', image: '/images/treat-slice.jpg',
    badge: 'Same Day', badgeColor: 'green', inStock: true, featured: false, sortOrder: 1,
  },
  {
    id: 'dt-2', name: 'Cake Loaves', category: 'daily-treats',
    description: 'Moist loaf cakes for sharing or gifting.',
    priceLabel: 'From ₦4,500', image: '/images/treat-loaf.jpg',
    badge: 'Same Day', badgeColor: 'green', inStock: true, featured: false, sortOrder: 2,
  },
  {
    id: 'dt-3', name: 'Banana Bread', category: 'daily-treats',
    description: 'Our banana bread, baked fresh and very moist.',
    priceLabel: 'From ₦3,500', image: '/images/treat-banana.jpg',
    badge: 'Fan Fave', badgeColor: 'rose', inStock: true, featured: true, sortOrder: 3,
  },
  {
    id: 'dt-4', name: 'Tres Leches', category: 'daily-treats',
    description: 'Sponge soaked in three kinds of milk. Light and creamy.',
    priceLabel: 'From ₦2,500', image: '/images/treat-treeleches.jpg',
    inStock: true, featured: false, sortOrder: 4,
  },
  {
    id: 'dt-5', name: 'Cupcakes', category: 'daily-treats',
    description: 'Decorated cupcakes in assorted flavours.',
    priceLabel: 'From ₦1,200', image: '/images/treat-cupcake.jpg',
    inStock: true, featured: false, sortOrder: 5,
  },
  {
    id: 'dt-6', name: 'Sandwiches', category: 'daily-treats',
    description: 'Made fresh every day.',
    priceLabel: 'From ₦1,200', image: '/images/pastry-sandwich.jpg',
    inStock: true, featured: false, sortOrder: 6,
  },

  // ── Events ────────────────────────────────────────────────────────────────
  {
    id: 'ev-1', name: 'Premium Treat Boxes', category: 'events',
    description: 'Boxes of our pastries and treats for gifting, staff appreciation and client thank-yous.',
    priceLabel: 'Custom Pricing', image: '/images/events-treatbox.jpg',
    badge: 'Most Popular', badgeColor: 'rose', inStock: true, featured: false, sortOrder: 1,
  },
  {
    id: 'ev-2', name: 'Office Breakfast Boxes', category: 'events',
    description: 'Fresh pastries and treats delivered to your office in the morning.',
    priceLabel: 'Custom Pricing', image: '/images/events-cupcakebox.jpg',
    inStock: true, featured: false, sortOrder: 2,
  },
  {
    id: 'ev-3', name: 'Small Chops Event Catering', category: 'events',
    description: 'Small chops catering for weddings, parties and corporate events.',
    priceLabel: 'Via WhatsApp', image: '/images/events-bulkorder.jpg',
    badge: 'Events', badgeColor: 'mauve', inStock: true, featured: false, sortOrder: 3,
  },
  {
    id: 'ev-4', name: 'Bulk Custom Packages', category: 'events',
    description: 'Large custom orders for conferences, launches and big celebrations. Minimum order applies.',
    priceLabel: 'Custom Pricing', image: '/images/cat-events.jpg',
    inStock: true, featured: false, sortOrder: 4,
  },
];

export const GALLERY: GalleryItem[] = [
  { id: 'g1',  title: 'Vintage Violet',      image: '/images/gallery-1.jpg', category: 'Custom Cake'   },
  { id: 'g2',  title: 'Lilac Dream',          image: '/images/gallery-2.jpg', category: 'Bigger Cake'   },
  { id: 'g3',  title: 'Blush Romance',        image: '/images/gallery-3.jpg', category: 'One Layer'     },
  { id: 'g4',  title: 'Pure Elegance',        image: '/images/gallery-4.jpg', category: 'Custom Cake'   },
  { id: 'g5',  title: 'Berry Luxe',           image: '/images/gallery-5.jpg', category: 'Bigger Cake'   },
  { id: 'g6',  title: 'Soft Petal',           image: '/images/gallery-6.jpg', category: 'One Layer'     },
  { id: 'g7',  title: 'Lavender Haze',        image: '/images/gallery-7.jpg', category: 'Custom Cake'   },
  { id: 'g8',  title: 'Rose Garden',          image: '/images/gallery-8.jpg', category: 'Bigger Cake'   },
  { id: 'g9',  title: 'Dusty Orchid',         image: '/images/gallery-9.jpg', category: 'One Layer'     },
  { id: 'g10', title: 'Chocolate Indulgence', image: '/images/cake-chocolate.jpg', category: 'Bigger Cake' },
  { id: 'g11', title: 'Red Velvet Love',      image: '/images/cake-redvelvet.jpg', category: 'One Layer'  },
  { id: 'g12', title: 'Drip Queen',           image: '/images/cake-drip.jpg',   category: 'Custom Cake'  },
];

export function getProducts(category?: string): Product[] {
  if (!category) return PRODUCTS;
  return PRODUCTS.filter(p => p.category === category);
}

// ── Best Sellers Section ──────────────────────────────────────────────────────
// These are stored locally and editable from the admin dashboard.
// IDs must match product IDs in PRODUCTS array above.

export interface BestSellersConfig {
  title: string;
  productIds: string[];
}

export const DEFAULT_BEST_SELLERS: BestSellersConfig = {
  title: 'Best Sellers',
  productIds: ['ol-1', 'ol-2', 'pa-3', 'bc-1', 'dt-3', 'pa-5'],
};

// LocalStorage key used by admin to persist changes
export const BEST_SELLERS_STORAGE_KEY = 'bloomies_best_sellers';

// Helper: read best sellers config (with localStorage override in browser)
export function getBestSellersConfig(): BestSellersConfig {
  if (typeof window === 'undefined') return DEFAULT_BEST_SELLERS;
  try {
    const stored = localStorage.getItem(BEST_SELLERS_STORAGE_KEY);
    if (stored) return JSON.parse(stored) as BestSellersConfig;
  } catch {}
  return DEFAULT_BEST_SELLERS;
}

// Helper: save best sellers config to localStorage
export function saveBestSellersConfig(config: BestSellersConfig): void {
  try {
    localStorage.setItem(BEST_SELLERS_STORAGE_KEY, JSON.stringify(config));
  } catch {}
}
