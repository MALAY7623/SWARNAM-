import { useMemo, useState } from 'react';
import { ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  PRODUCTS,
  type JewelleryCategory,
  type MetalFilter,
  type OccasionType,
} from '../data/products';
import {
  filterAndSortProducts,
  type PriceRangeFilter,
  type SortOption,
} from '../utils/commerce';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

const CATEGORIES: JewelleryCategory[] = [
  'Necklaces & Haars',
  'Earrings & Jhumkas',
  'Rings & Solitaires',
  'Bangles & Bracelets',
  'Mangalsutra',
  'Traditional & Bridal',
];

const METALS: MetalFilter[] = ['22KT Gold', '18KT Diamond', 'Polki & Jadau'];

const PRICE_RANGES: { value: PriceRangeFilter; label: string }[] = [
  { value: 'all', label: 'All Prices' },
  { value: 'under-1.5L', label: 'Under ₹1,50,000' },
  { value: '1.5L-3L', label: '₹1,50,000 – ₹3,00,000' },
  { value: '3L-5L', label: '₹3,00,000 – ₹5,00,000' },
  { value: 'above-5L', label: 'Above ₹5,00,000' },
];

const OCCASIONS: OccasionType[] = [
  'Bridal & Trousseau',
  'Festive & Ceremonial',
  'Everyday Fine',
  'Milestones & Gifting',
];

export function AllJewelleryPage() {
  const { navigate, catalogueFilters, setCatalogueFilters, resetCatalogueFilters } = useStore();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, catalogueFilters),
    [catalogueFilters],
  );

  const activeChips = useMemo(() => {
    const chips: { key: string; label: string; clear: () => void }[] = [];
    if (catalogueFilters.category && catalogueFilters.category !== 'all') {
      chips.push({
        key: 'category',
        label: catalogueFilters.category,
        clear: () => setCatalogueFilters((f) => ({ ...f, category: 'all' })),
      });
    }
    if (catalogueFilters.metal && catalogueFilters.metal !== 'all') {
      chips.push({
        key: 'metal',
        label: catalogueFilters.metal,
        clear: () => setCatalogueFilters((f) => ({ ...f, metal: 'all' })),
      });
    }
    if (catalogueFilters.priceRange && catalogueFilters.priceRange !== 'all') {
      const label =
        PRICE_RANGES.find((r) => r.value === catalogueFilters.priceRange)?.label ||
        catalogueFilters.priceRange;
      chips.push({
        key: 'priceRange',
        label,
        clear: () => setCatalogueFilters((f) => ({ ...f, priceRange: 'all' })),
      });
    }
    if (catalogueFilters.occasion && catalogueFilters.occasion !== 'all') {
      chips.push({
        key: 'occasion',
        label: catalogueFilters.occasion,
        clear: () => setCatalogueFilters((f) => ({ ...f, occasion: 'all' })),
      });
    }
    if (catalogueFilters.searchQuery?.trim()) {
      chips.push({
        key: 'search',
        label: `“${catalogueFilters.searchQuery.trim()}”`,
        clear: () => setCatalogueFilters((f) => ({ ...f, searchQuery: '' })),
      });
    }
    return chips;
  }, [catalogueFilters, setCatalogueFilters]);

  const FilterControls = (
    <div className="space-y-7">
      {/* Search within catalogue */}
      <div>
        <label
          htmlFor="catalogue-search"
          className="block text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold mb-2.5"
        >
          Refine by Keyword
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-warm-grey absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="catalogue-search"
            type="text"
            value={catalogueFilters.searchQuery || ''}
            onChange={(e) =>
              setCatalogueFilters((f) => ({ ...f, searchQuery: e.target.value }))
            }
            placeholder="Search Polki, Kaveri, 22KT..."
            className="w-full pl-9 pr-3 py-2.5 bg-white border border-champagne text-sm text-charcoal focus:border-heritage-green rounded-[2px]"
          />
        </div>
      </div>

      {/* Category */}
      <div className="pt-5 border-t border-champagne/60">
        <p className="text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold mb-3">
          Category
        </p>
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setCatalogueFilters((f) => ({ ...f, category: 'all' }))}
            className={`w-full text-left text-sm py-1 flex items-center justify-between cursor-pointer ${
              !catalogueFilters.category || catalogueFilters.category === 'all'
                ? 'text-heritage-green font-semibold'
                : 'text-charcoal-muted hover:text-heritage-green'
            }`}
          >
            <span>All Categories</span>
            <span className="text-xs text-warm-grey tabular-nums">{PRODUCTS.length}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat).length;
            const active = catalogueFilters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() =>
                  setCatalogueFilters((f) => ({
                    ...f,
                    category: active ? 'all' : cat,
                  }))
                }
                className={`w-full text-left text-sm py-1 flex items-center justify-between cursor-pointer ${
                  active
                    ? 'text-heritage-green font-semibold'
                    : 'text-charcoal-muted hover:text-heritage-green'
                }`}
              >
                <span>{cat}</span>
                <span className="text-xs text-warm-grey tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Metal & Purity */}
      <div className="pt-5 border-t border-champagne/60">
        <p className="text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold mb-3">
          Metal & Craft
        </p>
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setCatalogueFilters((f) => ({ ...f, metal: 'all' }))}
            className={`w-full text-left text-sm py-1 cursor-pointer ${
              !catalogueFilters.metal || catalogueFilters.metal === 'all'
                ? 'text-heritage-green font-semibold'
                : 'text-charcoal-muted hover:text-heritage-green'
            }`}
          >
            All Metals
          </button>
          {METALS.map((metal) => {
            const active = catalogueFilters.metal === metal;
            return (
              <button
                key={metal}
                type="button"
                onClick={() =>
                  setCatalogueFilters((f) => ({ ...f, metal: active ? 'all' : metal }))
                }
                className={`w-full text-left text-sm py-1 cursor-pointer ${
                  active
                    ? 'text-heritage-green font-semibold'
                    : 'text-charcoal-muted hover:text-heritage-green'
                }`}
              >
                {metal}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-5 border-t border-champagne/60">
        <p className="text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold mb-3">
          Indicative Price
        </p>
        <div className="space-y-2">
          {PRICE_RANGES.map((range) => {
            const active = (catalogueFilters.priceRange || 'all') === range.value;
            return (
              <button
                key={range.value}
                type="button"
                onClick={() =>
                  setCatalogueFilters((f) => ({ ...f, priceRange: range.value }))
                }
                className={`w-full text-left text-sm py-1 tabular-nums cursor-pointer ${
                  active
                    ? 'text-heritage-green font-semibold'
                    : 'text-charcoal-muted hover:text-heritage-green'
                }`}
              >
                {range.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Occasion */}
      <div className="pt-5 border-t border-champagne/60">
        <p className="text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold mb-3">
          Occasion
        </p>
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setCatalogueFilters((f) => ({ ...f, occasion: 'all' }))}
            className={`w-full text-left text-sm py-1 cursor-pointer ${
              !catalogueFilters.occasion || catalogueFilters.occasion === 'all'
                ? 'text-heritage-green font-semibold'
                : 'text-charcoal-muted hover:text-heritage-green'
            }`}
          >
            All Occasions
          </button>
          {OCCASIONS.map((occ) => {
            const active = catalogueFilters.occasion === occ;
            return (
              <button
                key={occ}
                type="button"
                onClick={() =>
                  setCatalogueFilters((f) => ({ ...f, occasion: active ? 'all' : occ }))
                }
                className={`w-full text-left text-sm py-1 cursor-pointer ${
                  active
                    ? 'text-heritage-green font-semibold'
                    : 'text-charcoal-muted hover:text-heritage-green'
                }`}
              >
                {occ}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Editorial Catalogue Header */}
      <section className="bg-warm-ivory border-b border-champagne/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-warm-grey mb-4"
          >
            <button
              type="button"
              onClick={() => navigate('/')}
              className="hover:text-heritage-green cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-charcoal font-medium">All Fine Jewellery</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
                The Svarnam Archive
              </p>
              <h1 className="mt-1.5 font-serif text-4xl sm:text-5xl text-heritage-green">
                All Fine Jewellery
              </h1>
              <p className="mt-2.5 text-sm text-charcoal-muted max-w-2xl leading-relaxed">
                Explore hallmarked 22KT temple gold, uncut polki bridal suites, and GIA-certified
                solitaires. Select any creation to inspect six high-resolution studio angles.
              </p>
            </div>
            <p
              data-testid="catalogue-result-count"
              className="text-xs uppercase tracking-[0.16em] text-heritage-green font-medium tabular-nums shrink-0"
            >
              Showing {filteredProducts.length} of {PRODUCTS.length} Creations
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Toolbar: Mobile Filter Trigger + Active Chips + Sort */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-champagne/60">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 bg-warm-ivory border border-champagne text-xs uppercase tracking-[0.14em] font-semibold text-heritage-green rounded-[2px] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filter{activeChips.length > 0 ? ` (${activeChips.length})` : ''}</span>
            </button>

            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.clear}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-warm-ivory border border-champagne text-xs text-heritage-green hover:border-heritage-green rounded-[2px] cursor-pointer"
              >
                <span>{chip.label}</span>
                <X className="w-3.5 h-3.5 text-warm-grey" />
              </button>
            ))}

            {activeChips.length > 0 && (
              <button
                type="button"
                onClick={resetCatalogueFilters}
                className="text-xs text-charcoal-muted hover:text-heritage-green underline underline-offset-4 ml-1 cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <label
              htmlFor="catalogue-sort"
              className="text-[11px] uppercase tracking-[0.16em] text-warm-grey"
            >
              Sort By
            </label>
            <select
              id="catalogue-sort"
              value={catalogueFilters.sort || 'featured'}
              onChange={(e) =>
                setCatalogueFilters((f) => ({
                  ...f,
                  sort: e.target.value as SortOption,
                }))
              }
              className="px-3.5 py-2 bg-white border border-champagne text-xs sm:text-sm text-charcoal focus:border-heritage-green rounded-[2px]"
            >
              <option value="featured">Curated Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest Creations</option>
            </select>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 bg-warm-ivory/40 border border-champagne/70 p-6 rounded-[2px]">
              {FilterControls}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="py-20 px-6 bg-warm-ivory/50 border border-champagne text-center rounded-[2px]">
                <h2 className="font-serif text-3xl text-heritage-green">
                  No Creations Match Your Current Selection
                </h2>
                <p className="mt-2 text-sm text-charcoal-muted max-w-md mx-auto">
                  Try widening your price range or clearing a metal filter to view all eight
                  handcrafted Svarnam creations.
                </p>
                <button
                  type="button"
                  onClick={resetCatalogueFilters}
                  className="mt-6 px-7 py-3.5 bg-heritage-green text-white text-xs uppercase tracking-[0.16em] hover:bg-heritage-green-deep transition-colors rounded-[2px] cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Full-Screen Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex flex-col bg-white"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Jewellery"
        >
          <div className="px-5 h-16 flex items-center justify-between border-b border-champagne">
            <h2 className="font-serif text-2xl text-heritage-green">Filter Jewellery</h2>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label="Close filters"
              className="p-2 text-charcoal hover:text-heritage-green cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-5">{FilterControls}</div>
          <div className="p-4 border-t border-champagne bg-warm-ivory flex gap-3">
            <button
              type="button"
              onClick={resetCatalogueFilters}
              className="flex-1 py-3.5 border border-heritage-green text-heritage-green text-xs uppercase tracking-[0.16em] font-semibold rounded-[2px] cursor-pointer"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="flex-1 py-3.5 bg-heritage-green text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-[2px] cursor-pointer"
            >
              Show {filteredProducts.length} Creations
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
