import type {
  JewelleryCategory,
  MetalFilter,
  OccasionType,
  Product,
} from '../data/products';
import {
  GOLD_BASE_SERIES,
  PURITY_MULTIPLIER,
  type GoldPeriod,
  type GoldPurity,
} from '../data/goldRates';

export interface CartItem {
  slug: string;
  quantity: number;
}

export interface BagSummary {
  itemCount: number;
  subtotalExclGst: number;
  gstAmount: number;
  total: number;
  gstRatePercent: number;
}

export type PriceRangeFilter =
  | 'all'
  | 'under-1.5L'
  | '1.5L-3L'
  | '3L-5L'
  | 'above-5L';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export interface CatalogueFilters {
  category?: JewelleryCategory | 'all';
  metal?: MetalFilter | 'all';
  priceRange?: PriceRangeFilter;
  occasion?: OccasionType | 'all';
  searchQuery?: string;
  sort?: SortOption;
}

export interface GoldRatePoint {
  dayIndex: number;
  dayLabel: string;
  value: number;
}

export interface GoldRateAnalytics {
  points: GoldRatePoint[];
  latest: number;
  previous: number;
  start: number;
  high: number;
  low: number;
  dailyDiff: number;
  dailyPct: number;
  periodDiff: number;
  periodPct: number;
}

export interface CheckoutFormValues {
  fullName: string;
  mobile: string;
  email: string;
  deliveryMethod: 'insured-home' | 'salon-collection';
  salonCity: string;
  streetAddress: string;
  city: string;
  pinCode: string;
  paymentMethod: 'upi-rtgs' | 'card';
  acceptedTerms: boolean;
}

export interface CheckoutValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CheckoutFormValues, string>>;
}

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  const isNeg = safe < 0;
  const formatted = Math.abs(safe).toLocaleString('en-IN');
  return `${isNeg ? '-' : ''}₹${formatted}`;
}

export function addToCartState(
  cart: CartItem[],
  slug: string,
  qty: number = 1,
): CartItem[] {
  const safeQty = Math.max(1, Math.min(10, Math.floor(qty)));
  const existing = cart.find((item) => item.slug === slug);
  if (existing) {
    return cart.map((item) =>
      item.slug === slug
        ? { ...item, quantity: Math.min(10, item.quantity + safeQty) }
        : item,
    );
  }
  return [...cart, { slug, quantity: safeQty }];
}

export function updateCartQuantity(
  cart: CartItem[],
  slug: string,
  qty: number,
): CartItem[] {
  const nextQty = Math.floor(qty);
  if (nextQty <= 0) {
    return cart.filter((item) => item.slug !== slug);
  }
  return cart.map((item) =>
    item.slug === slug ? { ...item, quantity: Math.min(10, nextQty) } : item,
  );
}

export function removeFromCart(cart: CartItem[], slug: string): CartItem[] {
  return cart.filter((item) => item.slug !== slug);
}

export function calculateBagSummary(
  cart: CartItem[],
  productMap: Record<string, Pick<Product, 'price'>>,
): BagSummary {
  let itemCount = 0;
  let subtotalExclGst = 0;

  for (const item of cart) {
    const product = productMap[item.slug];
    if (!product || item.quantity <= 0) continue;
    itemCount += item.quantity;
    subtotalExclGst += product.price * item.quantity;
  }

  const gstRatePercent = 3;
  const gstAmount = Math.round(subtotalExclGst * (gstRatePercent / 100));
  const total = subtotalExclGst + gstAmount;

  return {
    itemCount,
    subtotalExclGst,
    gstAmount,
    total,
    gstRatePercent,
  };
}

export function filterAndSortProducts(
  products: Product[],
  filters: CatalogueFilters,
): Product[] {
  const query = (filters.searchQuery || '').trim().toLowerCase();

  const filtered = products.filter((p) => {
    if (filters.category && filters.category !== 'all' && p.category !== filters.category) {
      return false;
    }
    if (filters.metal && filters.metal !== 'all' && p.metalFilter !== filters.metal) {
      return false;
    }
    if (filters.occasion && filters.occasion !== 'all' && !p.occasions.includes(filters.occasion)) {
      return false;
    }
    if (filters.priceRange && filters.priceRange !== 'all') {
      if (filters.priceRange === 'under-1.5L' && p.price >= 150000) return false;
      if (filters.priceRange === '1.5L-3L' && (p.price < 150000 || p.price > 300000)) return false;
      if (filters.priceRange === '3L-5L' && (p.price <= 300000 || p.price > 500000)) return false;
      if (filters.priceRange === 'above-5L' && p.price <= 500000) return false;
    }
    if (query) {
      const haystack = [
        p.name,
        p.collection,
        p.category,
        p.metalLabel,
        p.purity,
        p.shortDescription,
        p.sku,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  const sort = filters.sort || 'featured';
  const sorted = [...filtered];

  switch (sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      sorted.sort((a, b) => a.releaseOrder - b.releaseOrder);
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
      break;
  }

  return sorted;
}

export function calculateGoldExchangeValue(
  grams: number,
  purity: '22KT' | '18KT' | '14KT',
  base24kRatePerGram: number = 7540,
): {
  pureWeightGrams: number;
  ratePerGram: number;
  estimatedValue: number;
} {
  const safeGrams = Number.isFinite(grams) && grams > 0 ? grams : 0;
  const purityFactor =
    purity === '22KT' ? 0.916 : purity === '18KT' ? 0.75 : 0.585;
  const ratePerGram = Math.round(base24kRatePerGram * purityFactor);
  const pureWeightGrams = Number((safeGrams * purityFactor).toFixed(2));
  const estimatedValue = Math.round(safeGrams * ratePerGram);
  return {
    pureWeightGrams,
    ratePerGram,
    estimatedValue,
  };
}

export function computeGoldRateSeries(
  cityOffset: number,
  purity: GoldPurity,
  monthIndex: number,
  periodDays: GoldPeriod,
): GoldRateAnalytics {
  const clampedMonth = Math.max(0, Math.min(GOLD_BASE_SERIES.length - 1, monthIndex));
  const mult = PURITY_MULTIPLIER[purity];
  const fullMonth = GOLD_BASE_SERIES[clampedMonth];
  const slice = fullMonth.slice(-periodDays);

  const points: GoldRatePoint[] = slice.map((baseVal, idx) => {
    const dayNum = fullMonth.length - periodDays + idx + 1;
    return {
      dayIndex: dayNum,
      dayLabel: `Day ${String(dayNum).padStart(2, '0')}`,
      value: Math.round((baseVal + cityOffset) * mult),
    };
  });

  const values = points.map((p) => p.value);
  const latest = values[values.length - 1] ?? 0;
  const previous = values[Math.max(0, values.length - 2)] ?? latest;
  const start = values[0] ?? latest;
  const high = Math.max(...values);
  const low = Math.min(...values);

  const dailyDiff = latest - previous;
  const dailyPct = previous > 0 ? Number(((dailyDiff / previous) * 100).toFixed(2)) : 0;
  const periodDiff = latest - start;
  const periodPct = start > 0 ? Number(((periodDiff / start) * 100).toFixed(2)) : 0;

  return {
    points,
    latest,
    previous,
    start,
    high,
    low,
    dailyDiff,
    dailyPct,
    periodDiff,
    periodPct,
  };
}

export function validateCheckoutForm(
  values: CheckoutFormValues,
): CheckoutValidationResult {
  const errors: Partial<Record<keyof CheckoutFormValues, string>> = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name as it should appear on the invoice.';
  }

  const digits = values.mobile.replace(/\D/g, '');
  if (digits.length < 10) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address for order & certificate delivery.';
  }

  if (values.deliveryMethod === 'insured-home') {
    if (!values.streetAddress.trim() || values.streetAddress.trim().length < 6) {
      errors.streetAddress = 'Please enter your complete street address for insured transit.';
    }
    if (!values.city.trim()) {
      errors.city = 'Please enter your city.';
    }
    if (!/^\d{6}$/.test(values.pinCode.trim())) {
      errors.pinCode = 'Please enter a valid 6-digit Indian PIN code.';
    }
  } else if (!values.salonCity.trim()) {
    errors.salonCity = 'Please select your preferred Svarnam flagship salon.';
  }

  if (!values.acceptedTerms) {
    errors.acceptedTerms = 'Please confirm acceptance of Svarnam terms and hallmark policies.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
