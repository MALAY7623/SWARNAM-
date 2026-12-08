import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCT_MAP } from '../data/products';
import {
  addToCartState,
  calculateBagSummary,
  removeFromCart,
  updateCartQuantity,
  type BagSummary,
  type CartItem,
  type CatalogueFilters,
} from '../utils/commerce';

export type AppointmentModalType = 'salon' | 'bridal' | 'enquiry';

export interface AppointmentModalState {
  open: boolean;
  type: AppointmentModalType;
  productName?: string;
}

export interface ToastNotice {
  id: number;
  message: string;
  actionLabel?: string;
  actionRoute?: string;
}

interface StoreContextValue {
  pathname: string;
  navigate: (to: string, presetFilters?: CatalogueFilters) => void;
  catalogueFilters: CatalogueFilters;
  setCatalogueFilters: React.Dispatch<React.SetStateAction<CatalogueFilters>>;
  resetCatalogueFilters: () => void;
  cart: CartItem[];
  bagSummary: BagSummary;
  addToBag: (slug: string, qty?: number, silent?: boolean) => void;
  setBagQuantity: (slug: string, qty: number) => void;
  removeItemFromBag: (slug: string) => void;
  clearBag: () => void;
  wishlist: string[];
  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  wishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  appointmentModal: AppointmentModalState;
  openAppointmentModal: (type: AppointmentModalType, productName?: string) => void;
  closeAppointmentModal: () => void;
  toast: ToastNotice | null;
  dismissToast: () => void;
}

const CART_STORAGE_KEY = 'svarnam_shopping_bag_v1';
const WISHLIST_STORAGE_KEY = 'svarnam_wishlist_v1';

const DEFAULT_FILTERS: CatalogueFilters = {
  category: 'all',
  metal: 'all',
  priceRange: 'all',
  occasion: 'all',
  searchQuery: '',
  sort: 'featured',
};

const StoreContext = createContext<StoreContextValue | null>(null);

function readStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        typeof item?.slug === 'string' &&
        Boolean(PRODUCT_MAP[item.slug]) &&
        typeof item?.quantity === 'number' &&
        item.quantity > 0,
    );
  } catch {
    return [];
  }
}

function readStoredWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((slug): slug is string => typeof slug === 'string' && Boolean(PRODUCT_MAP[slug]));
  } catch {
    return [];
  }
}

const RAW_BASE = import.meta.env.BASE_URL || '/';
const BASE_PREFIX = RAW_BASE === '/' ? '' : RAW_BASE.replace(/\/+$/, '');

function normalizeAppRoute(rawPathname: string): string {
  let path = rawPathname || '/';
  if (BASE_PREFIX && path.startsWith(BASE_PREFIX)) {
    path = path.slice(BASE_PREFIX.length) || '/';
  }
  if (path === '/index.html') return '/';
  if (path.length > 1 && path.endsWith('/')) {
    path = path.replace(/\/+$/, '');
  }
  return path.startsWith('/') ? path : `/${path}`;
}

function toBrowserUrl(route: string): string {
  const clean = normalizeAppRoute(route);
  if (!BASE_PREFIX) return clean;
  return clean === '/' ? `${BASE_PREFIX}/` : `${BASE_PREFIX}${clean}`;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState<string>(() =>
    normalizeAppRoute(window.location.pathname),
  );
  const [catalogueFilters, setCatalogueFilters] = useState<CatalogueFilters>(DEFAULT_FILTERS);
  const [cart, setCart] = useState<CartItem[]>(() => readStoredCart());
  const [wishlist, setWishlist] = useState<string[]>(() => readStoredWishlist());
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [appointmentModal, setAppointmentModal] = useState<AppointmentModalState>({
    open: false,
    type: 'salon',
  });
  const [toast, setToast] = useState<ToastNotice | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizeAppRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string, actionLabel?: string, actionRoute?: string) => {
    setToast({ id: Date.now(), message, actionLabel, actionRoute });
  }, []);

  const navigate = useCallback((to: string, presetFilters?: CatalogueFilters) => {
    const normalized = normalizeAppRoute(to);
    if (presetFilters) {
      setCatalogueFilters({ ...DEFAULT_FILTERS, ...presetFilters });
    }
    const targetUrl = toBrowserUrl(normalized);
    if (targetUrl !== window.location.pathname) {
      window.history.pushState({}, '', targetUrl);
    }
    setPathname(normalized);
    setSearchOpen(false);
    setWishlistOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const resetCatalogueFilters = useCallback(() => {
    setCatalogueFilters(DEFAULT_FILTERS);
  }, []);

  const addToBag = useCallback(
    (slug: string, qty: number = 1, silent: boolean = false) => {
      const product = PRODUCT_MAP[slug];
      if (!product) return;
      setCart((prev) => addToCartState(prev, slug, qty));
      if (!silent) {
        showToast(`${product.name} added to your shopping bag.`, 'View Bag', '/shopping-bag');
      }
    },
    [showToast],
  );

  const setBagQuantity = useCallback((slug: string, qty: number) => {
    setCart((prev) => updateCartQuantity(prev, slug, qty));
  }, []);

  const removeItemFromBag = useCallback((slug: string) => {
    setCart((prev) => removeFromCart(prev, slug));
  }, []);

  const clearBag = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (slug: string) => {
      const product = PRODUCT_MAP[slug];
      if (!product) return;
      setWishlist((prev) => {
        const exists = prev.includes(slug);
        if (exists) {
          showToast(`Removed ${product.name} from Saved Creations.`);
          return prev.filter((item) => item !== slug);
        }
        showToast(`Saved ${product.name} to your curation.`);
        return [...prev, slug];
      });
    },
    [showToast],
  );

  const isWishlisted = useCallback((slug: string) => wishlist.includes(slug), [wishlist]);

  const openAppointmentModal = useCallback((type: AppointmentModalType, productName?: string) => {
    setAppointmentModal({ open: true, type, productName });
  }, []);

  const closeAppointmentModal = useCallback(() => {
    setAppointmentModal((prev) => ({ ...prev, open: false }));
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const bagSummary = useMemo(() => calculateBagSummary(cart, PRODUCT_MAP), [cart]);

  const value = useMemo<StoreContextValue>(
    () => ({
      pathname,
      navigate,
      catalogueFilters,
      setCatalogueFilters,
      resetCatalogueFilters,
      cart,
      bagSummary,
      addToBag,
      setBagQuantity,
      removeItemFromBag,
      clearBag,
      wishlist,
      toggleWishlist,
      isWishlisted,
      searchOpen,
      setSearchOpen,
      wishlistOpen,
      setWishlistOpen,
      appointmentModal,
      openAppointmentModal,
      closeAppointmentModal,
      toast,
      dismissToast,
    }),
    [
      pathname,
      navigate,
      catalogueFilters,
      resetCatalogueFilters,
      cart,
      bagSummary,
      addToBag,
      setBagQuantity,
      removeItemFromBag,
      clearBag,
      wishlist,
      toggleWishlist,
      isWishlisted,
      searchOpen,
      wishlistOpen,
      appointmentModal,
      openAppointmentModal,
      closeAppointmentModal,
      toast,
      dismissToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
