import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { PRODUCTS, PRODUCT_MAP } from '../data/products';
import { SVARNAM_ASSETS } from '../data/assets';
import { formatINR } from '../utils/commerce';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from './LuxuryImage';

export function SvarnamMark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="26"
        height="26"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M18 2L33 18L18 34L3 18L18 2Z"
          stroke={light ? '#D8C8AA' : '#142A26'}
          strokeWidth="1.25"
        />
        <path
          d="M18 7.5L27.5 18L18 28.5L8.5 18L18 7.5Z"
          stroke="#B3945B"
          strokeWidth="1.25"
        />
        <circle cx="18" cy="18" r="2.2" fill="#B3945B" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[21px] sm:text-2xl tracking-[0.22em] font-medium ${
            light ? 'text-warm-ivory' : 'text-heritage-green'
          }`}
        >
          SVARNAM
        </span>
        <span
          className={`text-[9px] uppercase tracking-[0.28em] mt-0.5 ${
            light ? 'text-champagne/80' : 'text-warm-grey'
          }`}
        >
          Fine Jewellery
        </span>
      </span>
    </span>
  );
}

export function Navbar() {
  const {
    pathname,
    navigate,
    bagSummary,
    wishlist,
    toggleWishlist,
    addToBag,
    searchOpen,
    setSearchOpen,
    wishlistOpen,
    setWishlistOpen,
    openAppointmentModal,
  } = useStore();

  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const megaTimeout = useRef<number | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const isCheckout = pathname === '/checkout';

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    } else {
      setSearchTerm('');
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileMenuOpen(false);
        setSearchOpen(false);
        setWishlistOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen, setWishlistOpen]);

  const searchResults = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter((p) =>
      `${p.name} ${p.collection} ${p.category} ${p.metalLabel} ${p.purity}`
        .toLowerCase()
        .includes(q),
    );
  }, [searchTerm]);

  const savedProducts = useMemo(
    () => wishlist.map((slug) => PRODUCT_MAP[slug]).filter(Boolean),
    [wishlist],
  );

  const openMega = () => {
    if (megaTimeout.current) window.clearTimeout(megaTimeout.current);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (megaTimeout.current) window.clearTimeout(megaTimeout.current);
    megaTimeout.current = window.setTimeout(() => setMegaOpen(false), 140);
  };

  // Focused Checkout Header matching svarnam_checkout.html
  if (isCheckout) {
    return (
      <header className="sticky top-0 z-40 bg-white border-b border-champagne/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/shopping-bag')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-charcoal-muted hover:text-heritage-green cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Bag</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="Svarnam Home"
            className="cursor-pointer"
          >
            <SvarnamMark />
          </button>

          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-heritage-green">
            <ShieldCheck className="w-4 h-4 text-antique-gold" />
            <span className="hidden sm:inline">Secure Checkout</span>
          </div>
        </div>
      </header>
    );
  }

  const navLinkClass = (active: boolean) =>
    `relative py-2 text-[12px] uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${
      active
        ? 'text-heritage-green after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-antique-gold'
        : 'text-charcoal hover:text-heritage-green'
    }`;

  return (
    <>
      {announcementVisible && (
        <div className="bg-heritage-green text-warm-ivory border-b border-antique-gold/25">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 min-h-9 py-1.5 flex items-center justify-between gap-4 text-[11px] tracking-[0.12em]">
            <div className="hidden md:block w-5" />
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center mx-auto">
              <span className="uppercase">100% BIS 916 HUID Hallmarked</span>
              <span className="text-antique-gold hidden sm:inline">·</span>
              <span className="hidden sm:inline uppercase">
                Complimentary Insured Armoured Delivery
              </span>
              <span className="text-antique-gold">·</span>
              <button
                type="button"
                onClick={() => navigate('/gold-rate-today')}
                className="uppercase text-champagne hover:text-white underline underline-offset-4 decoration-antique-gold/70 cursor-pointer"
              >
                Gold Rate Today: ₹7,540/g (24K)
              </button>
            </div>
            <button
              type="button"
              onClick={() => setAnnouncementVisible(false)}
              aria-label="Dismiss announcement"
              className="text-champagne/80 hover:text-white p-0.5 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-champagne/75">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Brand Mark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 text-heritage-green hover:bg-warm-ivory rounded-[2px] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              aria-label="Svarnam Fine Jewellery Home"
              className="cursor-pointer text-left"
            >
              <SvarnamMark />
            </button>
          </div>

          {/* Center: Desktop Primary Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 xl:gap-9">
            <div
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
            >
              <button
                type="button"
                onClick={() => {
                  setMegaOpen((v) => !v);
                }}
                aria-expanded={megaOpen}
                className={`inline-flex items-center gap-1 ${navLinkClass(
                  pathname === '/all-jewellery' || pathname.startsWith('/product/'),
                )}`}
              >
                <span>Jewellery</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    megaOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate('/all-jewellery', { occasion: 'Bridal & Trousseau' })}
              className={navLinkClass(false)}
            >
              Bridal Salon
            </button>

            <button
              type="button"
              onClick={() => navigate('/gold-rate-today')}
              className={navLinkClass(pathname === '/gold-rate-today')}
            >
              Gold Rate Today
            </button>

            <button
              type="button"
              onClick={() => navigate('/about')}
              className={navLinkClass(pathname === '/about')}
            >
              About Svarnam
            </button>

            <button
              type="button"
              onClick={() => openAppointmentModal('salon')}
              className="text-[12px] uppercase tracking-[0.16em] font-medium text-antique-gold-dark hover:text-heritage-green transition-colors cursor-pointer"
            >
              Book Viewing
            </button>
          </nav>

          {/* Right: Search, Wishlist, Shopping Bag */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewellery"
              className="p-2.5 text-charcoal hover:text-heritage-green hover:bg-warm-ivory/70 transition-colors rounded-[2px] cursor-pointer"
            >
              <Search className="w-[19px] h-[19px] stroke-[1.6]" />
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label={`Saved creations (${wishlist.length})`}
              className="relative p-2.5 text-charcoal hover:text-heritage-green hover:bg-warm-ivory/70 transition-colors rounded-[2px] cursor-pointer"
            >
              <Heart className="w-[19px] h-[19px] stroke-[1.6]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 flex items-center justify-center bg-antique-gold text-white text-[10px] font-semibold tabular-nums rounded-[2px]">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate('/shopping-bag')}
              aria-label={`Shopping bag (${bagSummary.itemCount} items)`}
              className="relative inline-flex items-center gap-2 p-2.5 text-charcoal hover:text-heritage-green hover:bg-warm-ivory/70 transition-colors rounded-[2px] cursor-pointer"
            >
              <ShoppingBag className="w-[19px] h-[19px] stroke-[1.6]" />
              <span
                data-testid="header-bag-count"
                className="min-w-[18px] h-[18px] px-1 flex items-center justify-center bg-heritage-green text-warm-ivory text-[10px] font-semibold tabular-nums rounded-[2px]"
              >
                {bagSummary.itemCount}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        {megaOpen && (
          <div
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-champagne shadow-lg z-40"
          >
            <div className="max-w-[1360px] mx-auto px-8 py-9 grid grid-cols-12 gap-8">
              <div className="col-span-3 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold pb-2 border-b border-champagne/60">
                  By Category
                </p>
                <ul className="space-y-2.5 text-sm">
                  {[
                    { label: 'All Fine Jewellery', filters: {} },
                    { label: 'Necklaces & Haars', filters: { category: 'Necklaces & Haars' as const } },
                    { label: 'Earrings & Jhumkas', filters: { category: 'Earrings & Jhumkas' as const } },
                    { label: 'Rings & Solitaires', filters: { category: 'Rings & Solitaires' as const } },
                    { label: 'Bangles & Bracelets', filters: { category: 'Bangles & Bracelets' as const } },
                    { label: 'Mangalsutra', filters: { category: 'Mangalsutra' as const } },
                    { label: 'Traditional & Bridal', filters: { category: 'Traditional & Bridal' as const } },
                  ].map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => navigate('/all-jewellery', item.filters)}
                        className="text-charcoal-muted hover:text-heritage-green hover:translate-x-0.5 transition-all cursor-pointer"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-3 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold pb-2 border-b border-champagne/60">
                  By Metal & Craft
                </p>
                <ul className="space-y-2.5 text-sm">
                  {[
                    { label: '22KT Hallmarked Gold', filters: { metal: '22KT Gold' as const } },
                    { label: '18KT Certified Diamonds', filters: { metal: '18KT Diamond' as const } },
                    { label: 'Uncut Polki & Heritage Jadau', filters: { metal: 'Polki & Jadau' as const } },
                  ].map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => navigate('/all-jewellery', item.filters)}
                        className="text-charcoal-muted hover:text-heritage-green transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>

                <p className="pt-4 text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold pb-2 border-b border-champagne/60">
                  By Indicative Price
                </p>
                <ul className="space-y-2 text-sm">
                  {[
                    { label: 'Under ₹1,50,000', filters: { priceRange: 'under-1.5L' as const } },
                    { label: '₹1,50,000 – ₹3,00,000', filters: { priceRange: '1.5L-3L' as const } },
                    { label: '₹3,00,000 – ₹5,00,000', filters: { priceRange: '3L-5L' as const } },
                    { label: 'Above ₹5,00,000', filters: { priceRange: 'above-5L' as const } },
                  ].map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => navigate('/all-jewellery', item.filters)}
                        className="text-charcoal-muted hover:text-heritage-green transition-colors tabular-nums cursor-pointer"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold pb-2 border-b border-champagne/60">
                  By Occasion
                </p>
                <ul className="space-y-2.5 text-sm">
                  {[
                    'Bridal & Trousseau',
                    'Festive & Ceremonial',
                    'Everyday Fine',
                    'Milestones & Gifting',
                  ].map((occ) => (
                    <li key={occ}>
                      <button
                        type="button"
                        onClick={() =>
                          navigate('/all-jewellery', {
                            occasion: occ as
                              | 'Bridal & Trousseau'
                              | 'Festive & Ceremonial'
                              | 'Everyday Fine'
                              | 'Milestones & Gifting',
                          })
                        }
                        className="text-charcoal-muted hover:text-heritage-green transition-colors cursor-pointer text-left"
                      >
                        {occ}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-4 bg-warm-ivory border border-champagne/70 p-4 flex gap-4 items-center">
                <div className="w-28 h-36 shrink-0 overflow-hidden bg-heritage-green">
                  <LuxuryImage
                    src={SVARNAM_ASSETS.homepage.megaMenuCampaign}
                    alt="Virasat Bridal Campaign"
                    className="w-full h-full object-cover"
                    darkBackdrop
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-antique-gold-dark font-semibold">
                    Signature Campaign
                  </p>
                  <h3 className="font-serif text-xl text-heritage-green leading-snug">
                    The Virasat Royal Bridal Edit
                  </h3>
                  <p className="text-xs text-charcoal-muted leading-relaxed">
                    Heirloom 22KT kundan polki and layered jadau haars crafted for modern pheras.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/product/virasat-polki-suite')}
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] font-semibold text-heritage-green hover:text-antique-gold-dark pt-1 cursor-pointer"
                  >
                    <span>Explore Virasat</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div
            className="fixed inset-0 bg-charcoal/55"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-[86vw] max-w-sm bg-white h-full flex flex-col border-r border-champagne overflow-y-auto">
            <div className="px-5 h-16 flex items-center justify-between border-b border-champagne/70">
              <SvarnamMark />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-charcoal hover:text-heritage-green cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 flex-1 space-y-6">
              <div className="space-y-1">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'All Fine Jewellery', to: '/all-jewellery' },
                  { label: 'Gold Rate Today', to: '/gold-rate-today' },
                  { label: 'About Svarnam', to: '/about' },
                  { label: `Shopping Bag (${bagSummary.itemCount})`, to: '/shopping-bag' },
                ].map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => navigate(link.to)}
                    className="w-full py-3 flex items-center justify-between border-b border-champagne/40 font-serif text-xl text-heritage-green text-left cursor-pointer"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-antique-gold" />
                  </button>
                ))}
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold mb-3">
                  Explore Categories
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Necklaces & Haars',
                    'Earrings & Jhumkas',
                    'Rings & Solitaires',
                    'Bangles & Bracelets',
                    'Mangalsutra',
                    'Traditional & Bridal',
                  ].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() =>
                        navigate('/all-jewellery', {
                          category: cat as
                            | 'Necklaces & Haars'
                            | 'Earrings & Jhumkas'
                            | 'Rings & Solitaires'
                            | 'Bangles & Bracelets'
                            | 'Mangalsutra'
                            | 'Traditional & Bridal',
                        })
                      }
                      className="px-3 py-2.5 bg-warm-ivory border border-champagne/60 text-xs text-charcoal text-left hover:border-antique-gold cursor-pointer rounded-[2px]"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 bg-heritage-green text-warm-ivory space-y-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-champagne">
                Private Salon Concierge
              </p>
              <p className="text-xs text-warm-ivory/80 leading-relaxed">
                Reserve a private trousseau consultation or diamond viewing at our flagship salons.
              </p>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAppointmentModal('salon');
                }}
                className="w-full py-3 bg-antique-gold text-heritage-green text-xs uppercase tracking-[0.16em] font-semibold hover:bg-champagne transition-colors rounded-[2px] cursor-pointer"
              >
                Book Private Viewing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/60 flex items-start justify-center pt-16 sm:pt-24 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search Svarnam creations"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white border border-champagne rounded-[2px] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-champagne/80">
              <Search className="w-5 h-5 text-antique-gold shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchTerm.trim()) {
                    navigate('/all-jewellery', { searchQuery: searchTerm.trim() });
                  }
                }}
                placeholder="Search Kaveri Haar, Polki, Solitaire Ring, 22KT Gold..."
                className="w-full text-sm sm:text-base text-charcoal placeholder:text-warm-grey focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 text-charcoal-muted hover:text-heritage-green cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 max-h-[65vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-warm-grey">
                  {searchTerm.trim()
                    ? `${searchResults.length} Matching Creation${searchResults.length === 1 ? '' : 's'}`
                    : 'Signature Creations'}
                </p>
                {searchTerm.trim() && (
                  <button
                    type="button"
                    onClick={() => navigate('/all-jewellery', { searchQuery: searchTerm.trim() })}
                    className="text-xs text-heritage-green underline underline-offset-4 cursor-pointer"
                  >
                    Filter in Catalogue
                  </button>
                )}
              </div>

              {searchResults.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="font-serif text-xl text-heritage-green">No exact match found</p>
                  <p className="mt-1 text-xs text-warm-grey">
                    Try searching for Polki, Solitaire, Mangalsutra, Emerald, or Kada.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {searchResults.map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => navigate(`/product/${item.slug}`)}
                      className="flex items-center gap-3.5 p-2.5 border border-champagne/60 hover:border-antique-gold bg-white hover:bg-warm-ivory/40 text-left transition-colors rounded-[2px] cursor-pointer"
                    >
                      <div className="w-16 h-20 bg-warm-ivory shrink-0 overflow-hidden">
                        <LuxuryImage
                          src={item.gallery[0].src}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.14em] text-antique-gold-dark">
                          {item.metalLabel}
                        </p>
                        <p className="font-serif text-lg text-charcoal truncate">{item.name}</p>
                        <p className="text-xs text-charcoal-muted tabular-nums mt-0.5">
                          {formatINR(item.price)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Wishlist Slide-Over Drawer */}
      {wishlistOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved Creations"
        >
          <div
            className="fixed inset-0 bg-charcoal/55"
            onClick={() => setWishlistOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-l border-champagne">
            <div className="px-6 h-16 sm:h-20 flex items-center justify-between border-b border-champagne/80">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-antique-gold-dark">
                  Personal Curation
                </p>
                <h2 className="font-serif text-2xl text-heritage-green">
                  Saved Creations ({savedProducts.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                aria-label="Close saved creations"
                className="p-2 text-charcoal-muted hover:text-heritage-green cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {savedProducts.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <Heart className="w-10 h-10 mx-auto text-champagne stroke-[1.3]" />
                  <h3 className="font-serif text-2xl text-heritage-green">
                    Your curation is empty
                  </h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed">
                    Tap the heart icon on any creation to save heirlooms for family viewing or salon
                    appointments.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/all-jewellery')}
                    className="inline-block px-6 py-3 bg-heritage-green text-white text-xs uppercase tracking-[0.16em] hover:bg-heritage-green-deep transition-colors rounded-[2px] cursor-pointer"
                  >
                    Explore Jewellery
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {savedProducts.map((product) => (
                    <div
                      key={product.slug}
                      className="flex gap-4 pb-4 border-b border-champagne/60"
                    >
                      <button
                        type="button"
                        onClick={() => navigate(`/product/${product.slug}`)}
                        className="w-20 h-24 bg-warm-ivory shrink-0 overflow-hidden cursor-pointer"
                      >
                        <LuxuryImage
                          src={product.gallery[0].src}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => navigate(`/product/${product.slug}`)}
                              className="font-serif text-lg text-heritage-green hover:underline text-left cursor-pointer"
                            >
                              {product.name}
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(product.slug)}
                              aria-label={`Remove ${product.name}`}
                              className="text-warm-grey hover:text-semantic-error p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-[11px] text-warm-grey">{product.metalLabel}</p>
                          <p className="text-sm font-medium text-charcoal tabular-nums mt-1">
                            {formatINR(product.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            addToBag(product.slug, 1);
                            setWishlistOpen(false);
                          }}
                          className="mt-2 self-start text-[11px] uppercase tracking-[0.15em] font-semibold text-heritage-green hover:text-antique-gold-dark underline underline-offset-4 cursor-pointer"
                        >
                          Move to Shopping Bag
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
