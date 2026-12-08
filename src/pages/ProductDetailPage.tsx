import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Mail,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  X,
  ZoomIn,
} from 'lucide-react';
import { PRODUCTS, PRODUCT_MAP } from '../data/products';
import { formatINR } from '../utils/commerce';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from '../components/LuxuryImage';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage({ slug }: { slug: string }) {
  const {
    navigate,
    addToBag,
    isWishlisted,
    toggleWishlist,
    openAppointmentModal,
  } = useStore();

  const product = PRODUCT_MAP[slug] ?? PRODUCTS[0];
  const [activeAngle, setActiveAngle] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedBanner, setAddedBanner] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [openMobileDetail, setOpenMobileDetail] = useState<string | null>('care');
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveAngle(0);
    setQuantity(1);
    setAddedBanner(false);
    setLightboxOpen(false);
  }, [product.slug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveAngle((prev) => (prev + 1) % product.gallery.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveAngle((prev) => (prev - 1 + product.gallery.length) % product.gallery.length);
      } else if (e.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product.gallery.length]);

  const saved = isWishlisted(product.slug);
  const currentImg = product.gallery[activeAngle] ?? product.gallery[0];

  const pairings = useMemo(
    () => product.pairings.map((s) => PRODUCT_MAP[s]).filter(Boolean),
    [product.pairings],
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta < 0) {
        setActiveAngle((prev) => (prev + 1) % product.gallery.length);
      } else {
        setActiveAngle((prev) => (prev - 1 + product.gallery.length) % product.gallery.length);
      }
    }
    touchStartX.current = null;
  };

  const handleAddToBag = () => {
    addToBag(product.slug, quantity);
    setAddedBanner(true);
  };

  const handleBuyNow = () => {
    addToBag(product.slug, quantity, true);
    navigate('/checkout');
  };

  const angle02 = product.gallery[1] ?? product.gallery[0];
  const angle03 = product.gallery[2] ?? product.gallery[0];
  const angle04 = product.gallery[3] ?? product.gallery[0];
  const angle05 = product.gallery[4] ?? product.gallery[0];
  const angle06 = product.gallery[5] ?? product.gallery[0];

  return (
    <div className="bg-white pb-20 lg:pb-0">
      {/* Breadcrumb Bar */}
      <div className="bg-warm-ivory/60 border-b border-champagne/60">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-warm-grey"
          >
            <button
              type="button"
              onClick={() => navigate('/')}
              className="hover:text-heritage-green cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button
              type="button"
              onClick={() => navigate('/all-jewellery', {})}
              className="hover:text-heritage-green cursor-pointer"
            >
              All Jewellery
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button
              type="button"
              onClick={() => navigate('/all-jewellery', { category: product.category })}
              className="hover:text-heritage-green cursor-pointer"
            >
              {product.category}
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-charcoal font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Split: 6-Angle Gallery Left + Contiguous Purchase Panel Right */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: 6-Angle Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div
              className="relative aspect-[4/5] bg-warm-ivory border border-champagne/70 overflow-hidden group"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <LuxuryImage
                src={currentImg.src}
                alt={currentImg.alt}
                className={`w-full h-full object-cover transition-transform duration-500 ${currentImg.cropClass || ''}`}
                eager
              />

              {/* Prev / Next Arrows */}
              <button
                type="button"
                onClick={() =>
                  setActiveAngle(
                    (prev) => (prev - 1 + product.gallery.length) % product.gallery.length,
                  )
                }
                aria-label="Previous angle"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white border border-champagne text-heritage-green flex items-center justify-center transition-colors rounded-[2px] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveAngle((prev) => (prev + 1) % product.gallery.length)
                }
                aria-label="Next angle"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white border border-champagne text-heritage-green flex items-center justify-center transition-colors rounded-[2px] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Angle Label + Zoom Trigger */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <span
                  data-testid="gallery-angle-label"
                  className="px-3 py-1.5 bg-heritage-green/90 text-warm-ivory text-[11px] uppercase tracking-[0.14em] tabular-nums rounded-[2px]"
                >
                  0{currentImg.index} · {currentImg.label}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Enlarge studio image"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 hover:bg-white border border-champagne text-heritage-green text-[11px] uppercase tracking-[0.14em] font-medium rounded-[2px] cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Zoom</span>
                </button>
              </div>
            </div>

            {/* 6-Angle Thumbnail Strip */}
            <div
              className="grid grid-cols-6 gap-2 sm:gap-3"
              role="tablist"
              aria-label="Six studio product angles"
            >
              {product.gallery.map((img, idx) => {
                const active = idx === activeAngle;
                return (
                  <button
                    key={img.index}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`View angle 0${img.index}: ${img.label}`}
                    onClick={() => setActiveAngle(idx)}
                    className={`relative aspect-square bg-warm-ivory overflow-hidden border transition-all rounded-[2px] cursor-pointer ${
                      active
                        ? 'border-heritage-green ring-1 ring-heritage-green'
                        : 'border-champagne/60 opacity-75 hover:opacity-100 hover:border-antique-gold'
                    }`}
                  >
                    <LuxuryImage
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1 right-1 px-1 py-0.5 bg-heritage-green/80 text-[9px] text-warm-ivory tabular-nums">
                      0{img.index}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Contiguous Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="border-b border-champagne/80 pb-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] uppercase tracking-[0.2em] text-antique-gold-dark font-semibold">
                  {product.collection}
                </p>
                <span className="text-[11px] text-warm-grey tabular-nums">SKU: {product.sku}</span>
              </div>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[44px] text-heritage-green leading-[1.1]">
                {product.name}
              </h1>
              <p className="mt-1.5 text-xs uppercase tracking-[0.16em] text-warm-grey">
                {product.category}
              </p>

              <div className="mt-5 flex items-baseline gap-3">
                <span
                  data-testid="pdp-price"
                  className="font-serif text-3xl sm:text-4xl text-charcoal tabular-nums"
                >
                  {formatINR(product.price)}
                </span>
                <span className="text-xs text-warm-grey">Indicative Price · Excl. 3% GST</span>
              </div>

              <p className="mt-4 text-sm text-charcoal-muted leading-relaxed">
                {product.shortDescription}
              </p>
            </div>

            {/* Key Specifications Grid */}
            <div className="grid grid-cols-2 gap-3.5 text-xs">
              <div className="p-3.5 bg-warm-ivory/60 border border-champagne/60 rounded-[2px]">
                <p className="text-[10px] uppercase tracking-[0.14em] text-warm-grey">Metal Type</p>
                <p className="mt-1 font-medium text-charcoal">{product.metalLabel}</p>
              </div>
              <div className="p-3.5 bg-warm-ivory/60 border border-champagne/60 rounded-[2px]">
                <p className="text-[10px] uppercase tracking-[0.14em] text-warm-grey">Purity</p>
                <p className="mt-1 font-medium text-charcoal">{product.purity}</p>
              </div>
              <div className="p-3.5 bg-warm-ivory/60 border border-champagne/60 rounded-[2px]">
                <p className="text-[10px] uppercase tracking-[0.14em] text-warm-grey">
                  Weight & Sizing
                </p>
                <p className="mt-1 font-medium text-charcoal tabular-nums">
                  {product.approxWeight}
                </p>
              </div>
              <div className="p-3.5 bg-warm-ivory/60 border border-champagne/60 rounded-[2px]">
                <p className="text-[10px] uppercase tracking-[0.14em] text-warm-grey">
                  Availability
                </p>
                <p className="mt-1 font-medium text-charcoal">{product.availability}</p>
              </div>
            </div>

            {/* Quantity & Primary Purchase Actions */}
            <div className="space-y-3.5 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.16em] text-charcoal-muted font-medium">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-champagne rounded-[2px]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 flex items-center justify-center text-charcoal hover:bg-warm-ivory cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span
                    data-testid="pdp-quantity"
                    className="w-10 text-center text-sm font-semibold tabular-nums text-charcoal"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                    aria-label="Increase quantity"
                    className="w-10 h-10 flex items-center justify-center text-charcoal hover:bg-warm-ivory cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  data-testid="add-to-bag-btn"
                  onClick={handleAddToBag}
                  className="py-4 px-5 bg-heritage-green text-white hover:bg-heritage-green-deep text-xs uppercase tracking-[0.18em] font-semibold transition-colors rounded-[2px] cursor-pointer"
                >
                  Add to Shopping Bag
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="py-4 px-5 bg-antique-gold text-heritage-green hover:bg-champagne text-xs uppercase tracking-[0.18em] font-semibold transition-colors rounded-[2px] cursor-pointer"
                >
                  Buy Now
                </button>
              </div>

              {addedBanner && (
                <div
                  role="status"
                  className="p-3.5 bg-warm-ivory border border-semantic-success/40 flex items-center justify-between gap-3 text-xs text-heritage-green rounded-[2px]"
                >
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Check className="w-4 h-4 text-semantic-success" />
                    Added {quantity} × {product.name} to your shopping bag.
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('/shopping-bag')}
                    className="uppercase tracking-[0.14em] font-semibold underline underline-offset-4 cursor-pointer shrink-0"
                  >
                    View Bag
                  </button>
                </div>
              )}

              {/* Secondary Concierge Actions */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.slug)}
                  aria-pressed={saved}
                  className={`py-3 px-2 border text-[11px] uppercase tracking-[0.12em] font-medium flex items-center justify-center gap-1.5 transition-colors rounded-[2px] cursor-pointer ${
                    saved
                      ? 'border-heritage-green bg-warm-ivory text-heritage-green'
                      : 'border-champagne text-charcoal hover:border-heritage-green'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-heritage-green' : ''}`} />
                  <span>{saved ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => openAppointmentModal('enquiry', product.name)}
                  className="py-3 px-2 border border-champagne text-charcoal hover:border-heritage-green text-[11px] uppercase tracking-[0.12em] font-medium flex items-center justify-center gap-1.5 transition-colors rounded-[2px] cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5 text-antique-gold-dark" />
                  <span>Enquire</span>
                </button>

                <button
                  type="button"
                  onClick={() => openAppointmentModal('salon', product.name)}
                  className="py-3 px-2 border border-champagne text-charcoal hover:border-heritage-green text-[11px] uppercase tracking-[0.12em] font-medium flex items-center justify-center gap-1.5 transition-colors rounded-[2px] cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-antique-gold-dark" />
                  <span>Viewing</span>
                </button>
              </div>
            </div>

            {/* Hallmark Assurance Line */}
            <div className="pt-4 border-t border-champagne/60 flex items-start gap-3 text-xs text-charcoal-muted">
              <ShieldCheck className="w-4 h-4 text-antique-gold shrink-0 mt-0.5" />
              <span>
                Accompanied by <strong className="text-charcoal">{product.hallmark}</strong>,
                itemized net-weight invoice, and 100% insured transit delivery.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Product Story */}
      <section className="bg-warm-ivory border-y border-champagne/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              Creation Story
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-heritage-green leading-tight">
              {product.storyHeading}
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              {product.storyBody}
            </p>
            <div className="pt-3 border-t border-champagne">
              <p className="text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold">
                Styling Inspiration
              </p>
              <p className="mt-2 text-sm text-charcoal leading-relaxed">{product.stylingBody}</p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] bg-warm-ivory-deep border border-champagne overflow-hidden">
              <LuxuryImage
                src={angle06.src}
                alt={`${product.name} editorial styling`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship & 3-Angle Focus Grid */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="aspect-square bg-warm-ivory border border-champagne overflow-hidden">
              <LuxuryImage
                src={angle04.src}
                alt={`${product.name} extreme macro craftsmanship`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              Craftsmanship & Atelier Details
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-heritage-green">
              {product.craftHeading}
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              {product.craftBody}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {product.craftSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="p-4 bg-warm-ivory/50 border border-champagne/70 rounded-[2px]"
                >
                  <p className="text-[10px] uppercase tracking-[0.16em] text-warm-grey">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-charcoal">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3-Angle Inspection Grid */}
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold mb-4">
            Architectural Perspective Study
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { img: angle02, idx: 1, title: 'Three-Quarter Volume' },
              { img: angle03, idx: 2, title: 'Side Profile & Articulation' },
              { img: angle05, idx: 4, title: 'Reverse, Clasp & Finish' },
            ].map((study) => (
              <button
                key={study.title}
                type="button"
                onClick={() => {
                  setActiveAngle(study.idx);
                  setLightboxOpen(true);
                }}
                className="group text-left bg-white border border-champagne/70 hover:border-antique-gold overflow-hidden rounded-[2px] cursor-pointer"
              >
                <div className="aspect-[4/3] bg-warm-ivory overflow-hidden">
                  <LuxuryImage
                    src={study.img.src}
                    alt={study.img.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <span className="font-serif text-lg text-heritage-green">{study.title}</span>
                  <ZoomIn className="w-4 h-4 text-antique-gold" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Jewellery Care, Insured Delivery & Billing Transparency */}
      <section className="bg-warm-ivory/60 border-y border-champagne/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {/* Desktop 3-Column Strip */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border border-champagne/70 rounded-[2px] space-y-2.5">
              <ShieldCheck className="w-5 h-5 text-antique-gold" />
              <h3 className="font-serif text-xl text-heritage-green">Jewellery Care & Salon Service</h3>
              <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                {product.careNote}
              </p>
            </div>
            <div className="p-6 bg-white border border-champagne/70 rounded-[2px] space-y-2.5">
              <Truck className="w-5 h-5 text-antique-gold" />
              <h3 className="font-serif text-xl text-heritage-green">Insured Armoured Transit</h3>
              <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                {product.deliveryNote}
              </p>
            </div>
            <div className="p-6 bg-white border border-champagne/70 rounded-[2px] space-y-2.5">
              <Calendar className="w-5 h-5 text-antique-gold" />
              <h3 className="font-serif text-xl text-heritage-green">Transparent Assay & Exchange</h3>
              <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                Itemized net-gold weight, stone value, and 3% GST invoice backed by Svarnam’s 100%
                lifetime gold exchange assurance across India.
              </p>
            </div>
          </div>

          {/* Mobile Accordions */}
          <div className="md:hidden divide-y divide-champagne bg-white border border-champagne rounded-[2px]">
            {[
              { id: 'care', title: 'Jewellery Care & Salon Service', body: product.careNote },
              { id: 'delivery', title: 'Insured Armoured Transit', body: product.deliveryNote },
              {
                id: 'transparency',
                title: 'Transparent Assay & Exchange',
                body: 'Itemized net-gold weight, stone value, and 3% GST invoice backed by Svarnam’s 100% lifetime gold exchange assurance across India.',
              },
            ].map((item) => {
              const isOpen = openMobileDetail === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenMobileDetail(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-4 py-4 flex items-center justify-between text-left font-serif text-lg text-heritage-green cursor-pointer"
                  >
                    <span>{item.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-antique-gold transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="px-4 pb-4 text-xs text-charcoal-muted leading-relaxed">
                      {item.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curated Pairings (You May Also Like) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              Curated Pairings
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl text-heritage-green">
              You May Also Like
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/all-jewellery', {})}
            className="text-xs uppercase tracking-[0.16em] font-semibold text-heritage-green hover:text-antique-gold-dark underline underline-offset-4 cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pairings.map((item) => (
            <ProductCard key={item.slug} product={item} compact />
          ))}
        </div>
      </section>

      {/* Mobile Slim Sticky Purchase Bar (<= 68px height) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-champagne px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.14em] text-warm-grey">Indicative</p>
          <p className="font-serif text-xl text-heritage-green font-semibold tabular-nums leading-none mt-0.5">
            {formatINR(product.price)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToBag}
          className="px-6 py-3 bg-heritage-green text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-[2px] cursor-pointer"
        >
          Add to Bag
        </button>
      </div>

      {/* Full-Screen Studio Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-heritage-green/95 flex flex-col items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} studio zoom lightbox`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="w-full max-w-4xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-warm-ivory mb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-antique-gold tabular-nums">
                  0{currentImg.index} / 0{product.gallery.length} · {currentImg.label}
                </p>
                <p className="font-serif text-xl sm:text-2xl">{product.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close zoom lightbox"
                className="p-2 text-champagne hover:text-white border border-champagne/30 rounded-[2px] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full max-h-[68vh] aspect-[4/3] bg-heritage-green-deep border border-antique-gold/40 flex items-center justify-center overflow-hidden">
              <LuxuryImage
                src={currentImg.src}
                alt={`${product.name} enlarged view`}
                className="w-full h-full object-contain"
                darkBackdrop
              />
              <button
                type="button"
                onClick={() =>
                  setActiveAngle(
                    (prev) => (prev - 1 + product.gallery.length) % product.gallery.length,
                  )
                }
                aria-label="Previous lightbox angle"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-heritage-green/80 hover:bg-heritage-green border border-antique-gold/50 text-warm-ivory flex items-center justify-center rounded-[2px] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveAngle((prev) => (prev + 1) % product.gallery.length)
                }
                aria-label="Next lightbox angle"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-heritage-green/80 hover:bg-heritage-green border border-antique-gold/50 text-warm-ivory flex items-center justify-center rounded-[2px] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 overflow-x-auto max-w-full pb-1">
              {product.gallery.map((img, idx) => (
                <button
                  key={img.index}
                  type="button"
                  onClick={() => setActiveAngle(idx)}
                  className={`w-14 h-14 shrink-0 border overflow-hidden rounded-[2px] cursor-pointer ${
                    idx === activeAngle
                      ? 'border-antique-gold opacity-100'
                      : 'border-champagne/30 opacity-55 hover:opacity-100'
                  }`}
                >
                  <LuxuryImage src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
