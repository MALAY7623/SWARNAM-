import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SVARNAM_ASSETS } from '../data/assets';
import {
  BRIDAL_REGIONS,
  FLAGSHIP_SALONS,
  JOURNAL_STORIES,
  PRODUCTS,
  SIGNATURE_COLLECTIONS,
  SVARNAM_ASSURANCES,
  type JewelleryCategory,
  type MetalFilter,
} from '../data/products';
import {
  calculateGoldExchangeValue,
  formatINR,
  type PriceRangeFilter,
} from '../utils/commerce';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from '../components/LuxuryImage';
import { ProductCard } from '../components/ProductCard';

export function HomePage() {
  const { navigate, openAppointmentModal } = useStore();

  // Interactive Gold Exchange Estimator state
  const [exchangeGrams, setExchangeGrams] = useState<string>('25');
  const [exchangePurity, setExchangePurity] = useState<'22KT' | '18KT' | '14KT'>('22KT');
  const base24kRate = 7540;

  const exchangeResult = useMemo(() => {
    const parsed = parseFloat(exchangeGrams);
    return calculateGoldExchangeValue(Number.isFinite(parsed) ? parsed : 0, exchangePurity, base24kRate);
  }, [exchangeGrams, exchangePurity]);

  // Private Invitations Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const featuredProducts = useMemo(() => PRODUCTS.slice(0, 4), []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterError('Please enter a valid email address for private preview invitations.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubmitted(true);
  };

  return (
    <div className="bg-white">
      {/* 1. CINEMATIC HERO */}
      <section className="relative bg-heritage-green text-warm-ivory overflow-hidden">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[580px] lg:min-h-[680px]">
          <div className="lg:col-span-6 px-4 sm:px-8 lg:px-12 py-14 sm:py-16 lg:py-24 flex flex-col justify-center order-2 lg:order-1">
            <p className="text-[11px] uppercase tracking-[0.24em] text-antique-gold font-medium">
              The House of Svarnam · Est. Three Generations
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[62px] leading-[1.06] font-normal text-warm-ivory tracking-[-0.01em]">
              Timeless Beauty.
              <br />
              <span className="italic text-champagne">A Legacy Beyond Generations.</span>
            </h1>
            <p className="mt-6 text-sm sm:text-base text-warm-ivory/80 leading-relaxed max-w-lg">
              Handcrafted 22KT BIS HUID hallmarked gold, syndicate uncut polki, and GIA-certified
              solitaires—born in our master karigar ateliers and presented with complete weight and
              purity transparency.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => navigate('/all-jewellery', {})}
                className="px-8 py-4 bg-antique-gold text-heritage-green hover:bg-champagne text-xs uppercase tracking-[0.18em] font-semibold transition-colors inline-flex items-center justify-center gap-2.5 rounded-[2px] cursor-pointer"
              >
                <span>Explore Fine Jewellery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => openAppointmentModal('salon')}
                className="px-7 py-4 border border-champagne/60 text-warm-ivory hover:border-antique-gold hover:text-champagne text-xs uppercase tracking-[0.18em] font-medium transition-colors rounded-[2px] cursor-pointer"
              >
                Book Private Viewing
              </button>
            </div>

            <div className="mt-10 pt-7 border-t border-champagne/20 grid grid-cols-3 gap-4 text-xs">
              <div>
                <p className="font-serif text-xl sm:text-2xl text-champagne tabular-nums">916 HUID</p>
                <p className="text-[11px] text-warm-ivory/70 mt-0.5">BIS Hallmarked 22KT</p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl text-champagne tabular-nums">GIA · IGI</p>
                <p className="text-[11px] text-warm-ivory/70 mt-0.5">Certified Natural Diamonds</p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl text-champagne tabular-nums">100%</p>
                <p className="text-[11px] text-warm-ivory/70 mt-0.5">Old-Gold Exchange Value</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[460px] lg:min-h-full order-1 lg:order-2 overflow-hidden">
            <LuxuryImage
              src={SVARNAM_ASSETS.homepage.heroMain}
              alt="Svarnam heritage polki and emerald choker campaign"
              className="w-full h-full object-cover object-top"
              eager
              darkBackdrop
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-heritage-green/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-heritage-green/50 lg:via-transparent lg:to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 bg-heritage-green/92 border border-antique-gold/45 px-4 py-3 text-warm-ivory max-w-xs">
              <p className="text-[10px] uppercase tracking-[0.2em] text-antique-gold">
                Featured Heirloom
              </p>
              <p className="font-serif text-lg mt-0.5">Virasat Polki & Emerald Suite</p>
              <button
                type="button"
                onClick={() => navigate('/product/virasat-polki-suite')}
                className="mt-1 text-[11px] uppercase tracking-[0.14em] text-champagne hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Inspect 6 Studio Angles
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION BAND */}
      <section className="bg-warm-ivory border-b border-champagne/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] bg-warm-ivory-deep border border-champagne/70 overflow-hidden">
              <LuxuryImage
                src={SVARNAM_ASSETS.homepage.brandIntro}
                alt="Handcrafted 22KT gold bangles and polki earrings on travertine"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              The House Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] text-heritage-green leading-[1.12]">
              Crafted with the Patience of Royal Ateliers, Priced with Modern Clarity.
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed max-w-2xl">
              Across India, fine jewellery is never a fleeting purchase—it is a family archive worn at
              ceremonies, blessed across generations, and trusted as enduring wealth. At Svarnam,
              every necklace, kada, and solitaire is finished by master karigars and accompanied by an
              exact net-weight and purity ledger.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-champagne">
              <div>
                <p className="font-serif text-3xl text-heritage-green tabular-nums">3 Generations</p>
                <p className="mt-1 text-xs text-charcoal-muted leading-relaxed">
                  Direct lineage with Jaipur jadau, South Indian nakshi, and Mumbai diamond guilds.
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-heritage-green tabular-nums">22KT & 18KT</p>
                <p className="mt-1 text-xs text-charcoal-muted leading-relaxed">
                  Laser-inscribed BIS HUID hallmarked gold and independently certified natural stones.
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-heritage-green tabular-nums">100% Clear</p>
                <p className="mt-1 text-xs text-charcoal-muted leading-relaxed">
                  Itemized gross weight, stone weight, net gold weight, making charge, and 3% GST.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-heritage-green hover:text-antique-gold-dark border-b border-heritage-green hover:border-antique-gold pb-1 transition-colors cursor-pointer"
              >
                <span>Read Our Heritage Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPLORE JEWELLERY CATEGORIES */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              Explore By Form
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] text-heritage-green">
              Jewellery Categories
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/all-jewellery', {})}
            className="self-start sm:self-auto inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-heritage-green hover:text-antique-gold-dark cursor-pointer"
          >
            <span>View Full Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {(
            [
              {
                title: 'Necklaces & Haars',
                caption: 'Temple Nakshi & Bridal Rani Haars',
                img: SVARNAM_ASSETS.homepage.catNecklaces,
                category: 'Necklaces & Haars' as JewelleryCategory,
              },
              {
                title: 'Earrings & Jhumkas',
                caption: 'Granulated 22KT Domes & Emeralds',
                img: SVARNAM_ASSETS.homepage.catEarrings,
                category: 'Earrings & Jhumkas' as JewelleryCategory,
              },
              {
                title: 'Rings & Solitaires',
                caption: 'GIA Emerald-Cut & Step-Cut Light',
                img: SVARNAM_ASSETS.homepage.catRings,
                category: 'Rings & Solitaires' as JewelleryCategory,
              },
              {
                title: 'Bangles & Bracelets',
                caption: 'Carved 22KT Kadas & Tennis Lines',
                img: SVARNAM_ASSETS.homepage.catBangles,
                category: 'Bangles & Bracelets' as JewelleryCategory,
              },
            ] as const
          ).map((cat) => (
            <button
              key={cat.title}
              type="button"
              onClick={() => navigate('/all-jewellery', { category: cat.category })}
              className="group text-left bg-white border border-champagne/60 hover:border-antique-gold transition-all rounded-[2px] overflow-hidden cursor-pointer"
            >
              <div className="aspect-[4/5] bg-warm-ivory overflow-hidden">
                <LuxuryImage
                  src={cat.img}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="font-serif text-xl sm:text-2xl text-heritage-green group-hover:text-antique-gold-dark transition-colors">
                  {cat.title}
                </h3>
                <p className="mt-1 text-xs text-warm-grey line-clamp-1">{cat.caption}</p>
              </div>
            </button>
          ))}
        </div>

        {/* 4 Secondary Architectural Links */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: 'Modern Mangalsutra', filters: { category: 'Mangalsutra' as JewelleryCategory } },
            {
              label: 'Traditional & Bridal Suites',
              filters: { category: 'Traditional & Bridal' as JewelleryCategory },
            },
            { label: 'Uncut Polki & Jadau', filters: { metal: 'Polki & Jadau' as MetalFilter } },
            { label: '18KT Diamond Fine', filters: { metal: '18KT Diamond' as MetalFilter } },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate('/all-jewellery', item.filters)}
              className="px-4 py-3.5 bg-warm-ivory hover:bg-warm-ivory-deep border border-champagne/70 flex items-center justify-between text-xs uppercase tracking-[0.14em] font-medium text-heritage-green transition-colors rounded-[2px] cursor-pointer"
            >
              <span className="truncate">{item.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-antique-gold shrink-0 ml-2" />
            </button>
          ))}
        </div>
      </section>

      {/* 4. FEATURED CREATIONS 4-CARD GRID */}
      <section className="bg-warm-ivory/60 border-y border-champagne/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
                Curated Atelier Releases
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] text-heritage-green">
                Featured Creations
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/all-jewellery', {})}
              className="self-start sm:self-auto px-6 py-3 border border-heritage-green text-heritage-green hover:bg-heritage-green hover:text-white text-xs uppercase tracking-[0.16em] font-medium transition-colors rounded-[2px] cursor-pointer"
            >
              Explore All 8 Creations
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SIGNATURE COLLECTIONS */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
            Distinct Aesthetic Chapters
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] text-heritage-green">
            Signature Collections
          </h2>
          <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
            From court-inspired Jaipur polki to architectural GIA solitaires, each Svarnam
            collection honours a singular craft discipline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SIGNATURE_COLLECTIONS.map((col) => (
            <div
              key={col.id}
              className="flex flex-col bg-white border border-champagne/70 hover:border-antique-gold transition-colors rounded-[2px] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => navigate(`/product/${col.featuredSlug}`)}
                className="aspect-[4/3] bg-warm-ivory overflow-hidden cursor-pointer"
              >
                <LuxuryImage
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </button>
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold">
                    {col.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl text-heritage-green">{col.title}</h3>
                  <p className="mt-2 text-xs text-charcoal-muted leading-relaxed">
                    {col.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/all-jewellery', { metal: col.filterMetal })}
                  className="mt-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-heritage-green hover:text-antique-gold-dark cursor-pointer"
                >
                  <span>Discover Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SHOP BY METAL & DISCOVER BY PRICE */}
      <section className="bg-warm-ivory border-y border-champagne/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-antique-gold-dark font-semibold">
              Precious Metallurgy
            </p>
            <h2 className="font-serif text-3xl text-heritage-green">Shop by Metal & Craft</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {(
                [
                  { label: '22KT Gold', sub: 'BIS 916 HUID', filter: '22KT Gold' as MetalFilter },
                  {
                    label: '18KT Diamond',
                    sub: 'GIA / IGI Certified',
                    filter: '18KT Diamond' as MetalFilter,
                  },
                  {
                    label: 'Polki & Jadau',
                    sub: '24KT Kundan Foil',
                    filter: 'Polki & Jadau' as MetalFilter,
                  },
                ] as const
              ).map((m) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => navigate('/all-jewellery', { metal: m.filter })}
                  className="p-4 bg-white border border-champagne hover:border-heritage-green text-left transition-colors rounded-[2px] cursor-pointer"
                >
                  <p className="font-serif text-xl text-heritage-green">{m.label}</p>
                  <p className="text-[11px] text-warm-grey mt-0.5">{m.sub}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-antique-gold-dark font-semibold">
              Transparent Valuation
            </p>
            <h2 className="font-serif text-3xl text-heritage-green">Discover by Indicative Price</h2>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {(
                [
                  { label: 'Under ₹1,50,000', range: 'under-1.5L' as PriceRangeFilter },
                  { label: '₹1,50,000 – ₹3,00,000', range: '1.5L-3L' as PriceRangeFilter },
                  { label: '₹3,00,000 – ₹5,00,000', range: '3L-5L' as PriceRangeFilter },
                  { label: 'Above ₹5,00,000', range: 'above-5L' as PriceRangeFilter },
                ] as const
              ).map((p) => (
                <button
                  key={p.range}
                  type="button"
                  onClick={() => navigate('/all-jewellery', { priceRange: p.range })}
                  className="px-4 py-4 bg-white border border-champagne hover:border-heritage-green flex items-center justify-between text-xs sm:text-sm font-medium text-charcoal tabular-nums transition-colors rounded-[2px] cursor-pointer"
                >
                  <span>{p.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-antique-gold shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. OUR HERITAGE & KARIGAR ATELIER (DEEP HERITAGE GREEN BAND) */}
      <section className="bg-heritage-green text-warm-ivory">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold font-semibold">
              Our Heritage & Karigar Atelier
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] leading-[1.1] text-warm-ivory">
              200+ Hours of Master Handcraft Behind Every Bridal Heirloom.
            </h2>
            <p className="text-sm sm:text-base text-warm-ivory/80 leading-relaxed">
              Every Svarnam masterpiece passes through specialized family guilds—never rushed, never
              stamped out by mass casting—ensuring even the reverse side resting against your skin is
              finished with quiet perfection.
            </p>

            <div className="space-y-5 pt-4 border-t border-champagne/20">
              {[
                {
                  step: '01',
                  title: 'Ghadai & Deep-Relief Nakshi',
                  desc: 'Artisans chase 22KT gold sheet by hand with fine chisels, bringing temple geometry and organic warmth to life.',
                },
                {
                  step: '02',
                  title: 'Kundan Foil & Syndicate Polki Setting',
                  desc: 'Pure 24KT gold kundan foil is burnished cold around uncut flat diamonds, amplifying natural candlelight fire.',
                },
                {
                  step: '03',
                  title: 'Reverse Meenakari & BIS HUID Assay',
                  desc: 'Kiln-fired crimson and heritage-green enamel finishes the reverse before laser-stamping the 6-digit BIS HUID hallmark.',
                },
              ].map((chapter) => (
                <div key={chapter.step} className="flex gap-4">
                  <span className="font-serif text-2xl text-antique-gold tabular-nums shrink-0">
                    {chapter.step}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-warm-ivory">{chapter.title}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-champagne/80 leading-relaxed">
                      {chapter.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/5] bg-heritage-green-deep border border-antique-gold/30 overflow-hidden">
              <LuxuryImage
                src={SVARNAM_ASSETS.homepage.karigarAtelier}
                alt="Master Indian karigar crafting gold filigree by hand"
                className="w-full h-full object-cover"
                darkBackdrop
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. THE BRIDAL SALON */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] bg-warm-ivory border border-champagne/70 overflow-hidden">
              <LuxuryImage
                src={SVARNAM_ASSETS.homepage.bridalPortrait}
                alt="Indian bride wearing layered gold and kundan bridal jewellery"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              The Svarnam Bridal Salon
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] text-heritage-green leading-[1.1]">
              Trousseaus Curated for Every Regional Indian Wedding Tradition.
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Reserve our private bridal lounge for an unhurried family appointment. Our senior
              trousseau advisors style necklines alongside your wedding weaves, coordinate custom
              dori lengths, and lock prevailing gold rates for bespoke commissions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {BRIDAL_REGIONS.map((region) => (
                <button
                  key={region.title}
                  type="button"
                  onClick={() => navigate(`/product/${region.slug}`)}
                  className="p-5 bg-warm-ivory/60 hover:bg-warm-ivory border border-champagne/70 hover:border-antique-gold text-left transition-colors rounded-[2px] cursor-pointer"
                >
                  <h3 className="font-serif text-xl text-heritage-green">{region.title}</h3>
                  <p className="mt-1.5 text-xs text-charcoal-muted leading-relaxed">
                    {region.detail}
                  </p>
                </button>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => openAppointmentModal('bridal')}
                className="px-7 py-3.5 bg-heritage-green text-white hover:bg-heritage-green-deep text-xs uppercase tracking-[0.18em] font-medium inline-flex items-center gap-2 rounded-[2px] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-antique-gold" />
                <span>Book Bridal Consultation</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/all-jewellery', { occasion: 'Bridal & Trousseau' })}
                className="px-6 py-3.5 border border-heritage-green text-heritage-green hover:bg-warm-ivory text-xs uppercase tracking-[0.16em] font-medium rounded-[2px] transition-colors cursor-pointer"
              >
                Browse Bridal Creations
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. THE SVARNAM STANDARD (6 ASSURANCE PILLARS) */}
      <section className="bg-warm-ivory border-y border-champagne/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              Unwavering Transparency
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] text-heritage-green">
              The Svarnam Standard
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SVARNAM_ASSURANCES.map((pillar) => (
              <div
                key={pillar.number}
                className="p-6 bg-white border border-champagne/80 rounded-[2px] space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl text-antique-gold tabular-nums">
                    {pillar.number}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-heritage-green/60" />
                </div>
                <h3 className="font-serif text-xl text-heritage-green">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INTERACTIVE GOLD EXCHANGE ESTIMATOR + MILESTONE GIFTING */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Gold Exchange Estimator */}
          <div className="lg:col-span-7 bg-heritage-green text-warm-ivory p-6 sm:p-10 rounded-[2px] border border-antique-gold/30">
            <div className="flex items-center gap-2 text-antique-gold text-[11px] uppercase tracking-[0.2em] font-semibold">
              <Scale className="w-4 h-4" />
              <span>100% Old-Gold Exchange Promise</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-warm-ivory">
              Gold Exchange Value Estimator
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-champagne/80 leading-relaxed">
              Estimate the exchange credit of your existing gold jewellery with zero hidden melting
              deductions. Tested transparently via XRF karatmeter at every Svarnam salon.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="exchange-grams-input"
                  className="block text-[11px] uppercase tracking-[0.16em] text-champagne mb-2"
                >
                  Net Gold Weight (Grams)
                </label>
                <input
                  id="exchange-grams-input"
                  type="number"
                  min="1"
                  max="2000"
                  step="0.5"
                  value={exchangeGrams}
                  onChange={(e) => setExchangeGrams(e.target.value)}
                  className="w-full px-4 py-3 bg-heritage-green-deep border border-champagne/40 text-white text-base tabular-nums focus:border-antique-gold rounded-[2px]"
                />
              </div>

              <div>
                <span className="block text-[11px] uppercase tracking-[0.16em] text-champagne mb-2">
                  Select Gold Purity
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['22KT', '18KT', '14KT'] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setExchangePurity(p)}
                      aria-pressed={exchangePurity === p}
                      className={`py-3 text-xs uppercase tracking-[0.14em] font-semibold border transition-colors rounded-[2px] cursor-pointer ${
                        exchangePurity === p
                          ? 'bg-antique-gold text-heritage-green border-antique-gold'
                          : 'bg-heritage-green-deep text-warm-ivory border-champagne/30 hover:border-antique-gold'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 p-5 bg-heritage-green-deep border border-antique-gold/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-champagne/80">
                  Estimated Exchange Credit ({exchangePurity})
                </p>
                <p
                  data-testid="exchange-estimate-value"
                  className="mt-1 font-serif text-3xl sm:text-4xl text-antique-gold tabular-nums"
                >
                  {formatINR(exchangeResult.estimatedValue)}
                </p>
                <p className="mt-1 text-[11px] text-champagne/75 tabular-nums">
                  Illustrative rate: {formatINR(exchangeResult.ratePerGram)}/g · Pure 24K equiv:{' '}
                  {exchangeResult.pureWeightGrams} g
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/gold-rate-today')}
                className="px-5 py-3 border border-champagne text-warm-ivory hover:bg-champagne hover:text-heritage-green text-xs uppercase tracking-[0.16em] font-medium transition-colors rounded-[2px] shrink-0 cursor-pointer"
              >
                View Gold Rate Today
              </button>
            </div>
          </div>

          {/* Milestone Gifting Card */}
          <div className="lg:col-span-5 bg-warm-ivory border border-champagne p-6 sm:p-10 flex flex-col justify-between rounded-[2px]">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-antique-gold-dark text-[11px] uppercase tracking-[0.2em] font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>Auspicious & Personal Milestones</span>
              </div>
              <h2 className="font-serif text-3xl text-heritage-green leading-snug">
                Heirloom Gifting & Sovereign Gold Coins
              </h2>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                From baby naming ceremonies and anniversaries to Diwali corporate trousseaus, each
                Svarnam gift is presented in our embossed forest-green vault case with handwritten
                calligraphy and verified assay documentation.
              </p>

              <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-charcoal">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-antique-gold rounded-full" />
                  <span>Ready-to-gift diamond solitaires, mangalsutras & jhumkas</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-antique-gold rounded-full" />
                  <span>Complimentary monogrammed greeting & tamper-evident sealing</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-antique-gold rounded-full" />
                  <span>Flexible exchange across all Svarnam flagship salons</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-champagne flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => navigate('/all-jewellery', { occasion: 'Milestones & Gifting' })}
                className="flex-1 py-3.5 bg-heritage-green text-white hover:bg-heritage-green-deep text-xs uppercase tracking-[0.16em] font-medium transition-colors rounded-[2px] cursor-pointer"
              >
                Explore Gift Edit
              </button>
              <button
                type="button"
                onClick={() => openAppointmentModal('enquiry', 'Milestone Gifting Concierge')}
                className="flex-1 py-3.5 border border-heritage-green text-heritage-green hover:bg-white text-xs uppercase tracking-[0.16em] font-medium transition-colors rounded-[2px] cursor-pointer"
              >
                Gift Concierge
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FLAGSHIP SALON EXPERIENCE */}
      <section className="bg-warm-ivory/60 border-t border-champagne/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              Flagship Salons Across India
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-heritage-green leading-tight">
              Step Into Quiet Hospitality & Unhurried Guidance.
            </h2>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              Visit our flagship architectural salons in Mumbai, Ahmedabad, New Delhi, and Bengaluru
              for private viewings, bridal drape trials, and live XRF purity verification.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {FLAGSHIP_SALONS.map((salon) => (
                <div
                  key={salon.city}
                  className="p-4 bg-white border border-champagne/75 rounded-[2px] space-y-1.5"
                >
                  <p className="font-serif text-lg text-heritage-green flex items-start gap-1.5">
                    <MapPin className="w-4 h-4 text-antique-gold shrink-0 mt-1" />
                    <span>{salon.city}</span>
                  </p>
                  <p className="text-xs text-charcoal-muted leading-relaxed pl-5.5">
                    {salon.address}
                  </p>
                  <p className="text-[11px] text-warm-grey pl-5.5 tabular-nums">{salon.hours}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => openAppointmentModal('salon')}
                className="px-7 py-3.5 bg-heritage-green text-white hover:bg-heritage-green-deep text-xs uppercase tracking-[0.18em] font-medium transition-colors rounded-[2px] cursor-pointer"
              >
                Reserve Private Salon Appointment
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/11] bg-warm-ivory border border-champagne overflow-hidden">
              <LuxuryImage
                src={SVARNAM_ASSETS.homepage.flagshipSalon}
                alt="Svarnam flagship jewellery salon interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 12. JOURNAL & PATRON TESTIMONIAL */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              The Svarnam Journal
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-heritage-green mb-8">
              Craft, Purity & Styling Notes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {JOURNAL_STORIES.map((story) => (
                <article
                  key={story.title}
                  className="p-5 border border-champagne/75 hover:border-antique-gold bg-white flex flex-col justify-between transition-colors rounded-[2px]"
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-antique-gold-dark font-semibold">
                      <span>{story.category}</span>
                      <span className="text-warm-grey">{story.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl text-heritage-green leading-snug">
                      {story.title}
                    </h3>
                    <p className="mt-2 text-xs text-charcoal-muted leading-relaxed">
                      {story.excerpt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(story.targetRoute)}
                    className="mt-5 self-start inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.15em] font-semibold text-heritage-green hover:text-antique-gold-dark cursor-pointer"
                  >
                    <span>Read Note</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-warm-ivory border border-champagne p-7 flex flex-col justify-between rounded-[2px]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-antique-gold-dark font-semibold">
                Patron Reflections
              </p>
              <blockquote className="mt-5 font-serif text-2xl text-heritage-green italic leading-relaxed">
                “My mother commissioned my bridal Rajwada Haar at Svarnam after comparing karigar
                finish and billing transparency across four heritage houses. The net-weight clarity
                and the way the polki rests over silk is unmatched.”
              </blockquote>
            </div>
            <div className="mt-6 pt-4 border-t border-champagne/80">
              <p className="text-sm font-semibold text-charcoal">Arundhati & Vikramaditya Mehta</p>
              <p className="text-xs text-warm-grey mt-0.5">
                Bridal Trousseau Patrons · Mumbai & Ahmedabad
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 13. PRIVATE INVITATIONS NEWSLETTER */}
      <section className="bg-warm-ivory border-t border-champagne/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
            Private Invitations
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-heritage-green">
            Receive Atelier Previews & Festive Gold Advisories
          </h2>
          <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
            Occasional dispatches on one-of-a-kind polki releases, Akshaya Tritiya bookings, and
            private salon exhibitions.
          </p>

          {newsletterSubmitted ? (
            <div className="mt-7 p-4 bg-white border border-semantic-success/40 inline-flex items-center gap-2.5 text-sm text-heritage-green rounded-[2px]">
              <CheckCircle2 className="w-5 h-5 text-semantic-success shrink-0" />
              <span>
                Thank you. <strong>{newsletterEmail}</strong> has been added to Svarnam Private
                Invitations.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="mt-7 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3.5 bg-white border border-champagne text-sm text-charcoal focus:border-heritage-green rounded-[2px]"
              />
              <button
                type="submit"
                className="px-7 py-3.5 bg-heritage-green text-white hover:bg-heritage-green-deep text-xs uppercase tracking-[0.18em] font-medium transition-colors rounded-[2px] cursor-pointer"
              >
                Request Invite
              </button>
            </form>
          )}
          {newsletterError && (
            <p className="mt-2 text-xs text-semantic-error" role="alert">
              {newsletterError}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
