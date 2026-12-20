export type DropFormat =
  | 'Apparel'
  | 'Enamel Pins'
  | 'Posters'
  | 'Zines/Scripts'
  | 'Audio/Digital Bundles';

export type AvailabilityStatus =
  | 'Now Boarding'
  | 'Low Allocation'
  | 'Pre-Order'
  | 'Open Edition'
  | 'Archive';

export type FulfillmentType = 'POD' | 'SMALL_BATCH' | 'HYBRID_DIGITAL';

export type BannerLabel =
  | 'The Immortal Vault'
  | 'Steinmetz Pictures'
  | 'Beckllen Creative'
  | 'KnightHawk'
  | 'WYD FILMS';

export type CheckoutProvider =
  | 'stripe_link'
  | 'fourthwall'
  | 'printify'
  | 'reservation_only';

export interface ColorwaySwatch {
  id: string;
  label: string;
  hex: string;
  accentHex: string;
  textHex: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  priceDeltaCents?: number;
  inStock: boolean;
  /** Optional external checkout URL override per variant (Stripe Payment Link / Fourthwall / Printify) */
  externalUrl?: string;
}

export interface MerchDrop {
  id: string;
  sku: string;
  title: string;
  subtitle: string;
  project: string;
  banner: BannerLabel;
  secondaryBanner?: BannerLabel;
  format: DropFormat;
  availability: AvailabilityStatus;
  featuredHero?: boolean;
  /** Edition label displayed on ticket stub (e.g., "Batch 01", "Archive Run") */
  batchLabel: string;
  /** Release or vault window label (e.g., "Dec 20 – Jan 10", "Vaulted Oct 2026") */
  releaseWindow: string;
  /** Remaining units for timed/limited runs; null for open POD */
  unitsRemaining: number | null;
  unitsTotal: number | null;
  priceCents: number;
  fulfillment: FulfillmentType;
  fulfillmentNote: string;
  leadTime: string;
  behindTheProp: string;
  specs: string[];
  colorways: ColorwaySwatch[];
  variants: ProductVariant[];
  artMotif: string;
  tags: string[];
  /** Optional direct external storefront link (Printify / Fourthwall / Stripe) */
  checkoutUrl?: string;
  /** Optional custom product image URL; falls back to generated SVG art mockup */
  imageUrl?: string;
  archivedDate?: string;
}

export interface CartItem {
  key: string;
  dropId: string;
  sku: string;
  title: string;
  project: string;
  banner: BannerLabel;
  format: DropFormat;
  colorwayId: string;
  colorwayLabel: string;
  colorwayHex: string;
  colorwayAccentHex: string;
  variantId: string;
  variantLabel: string;
  unitPriceCents: number;
  quantity: number;
  fulfillment: FulfillmentType;
  externalUrl?: string;
  artMotif: string;
}

export interface ReservationRecord {
  ticketId: string;
  email: string;
  note: string;
  createdAt: string;
  items: CartItem[];
  subtotalCents: number;
}

export interface FilterState {
  project: string;
  banner: string;
  format: string;
  availability: string;
  search: string;
  sort: 'featured' | 'ending_soon' | 'price_asc' | 'price_desc' | 'low_stock';
}
