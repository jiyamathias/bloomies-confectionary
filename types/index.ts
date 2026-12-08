export type ProductCategory =
  | 'one-layer'
  | 'bigger-cakes'
  | 'pastries'
  | 'small-chops'
  | 'daily-treats'
  | 'events';

// Customization fields that an admin can enable per cake
export type OneLayerCustomField =
  | 'flavour'
  | 'icing'
  | 'colour'
  | 'message'
  | 'occasion'
  | 'gender'
  | 'delivery'
  | 'addon_card'
  | 'addon_chamdor'
  | 'addon_candles'
  | 'notes';

export type BiggerCakeCustomField =
  | 'size_layers'
  | 'flavour_regular'
  | 'flavour_deluxe'
  | 'colour'
  | 'topper'
  | 'occasion'
  | 'gender'
  | 'delivery'
  | 'addon_card'
  | 'addon_chamdor'
  | 'addon_candles'
  | 'notes';

export type CakeCustomField = OneLayerCustomField | BiggerCakeCustomField;

export interface Product {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  basePrice?: number;
  unitPrice?: number;
  image: string;
  images?: string[];
  category: ProductCategory;
  badge?: string;
  badgeColor?: string;
  inStock: boolean;
  moq?: string;
  featured: boolean;
  sortOrder: number;
  customizationOptions?: CakeCustomField[];
  designStyle?: string;
  cakeColors?: string[];
  cakeSizes?: { label: string; price: number }[];
}

/** The cake choices that affect price. Sent to the server so it can recalculate the total. */
export interface CakeOptions {
  size?: string;
  icing?: 'buttercream' | 'whipped-cream';
  flavours?: string[];
  card?: boolean;
  chamdor?: boolean;
  candles?: number;
}

export interface CartItem {
  id: string;
  name: string;
  /** Price label shown in the cart */
  price: string;
  image: string;
  qty: number;
  customisation?: string;
  /** Catalogue id, used by the server to look up the real price */
  productId?: string;
  options?: CakeOptions;
  /** Price per unit in naira if it can be paid online, otherwise null (needs a quote) */
  unitPrice?: number | null;
  /** Full order details (message on cake, date, notes…) for the bakery */
  details?: string;
}

export interface AddOnSelection {
  card: boolean;
  cardMessage: string;
  chamdor: boolean;
  candles: number;
}

export const ADDON_PRICES = {
  card: 3000,
  chamdor: 6000,
  candlePerUnit: 500,
} as const;

export const ICING_SURCHARGE: Record<string, number> = {
  buttercream: 0,
  'whipped-cream': 2000,
};

export type GalleryItem = {
  id: string;
  title: string;
  image: string;
  category: string;
};
