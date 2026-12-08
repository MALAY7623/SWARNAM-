import {
  ArrowRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import { PRODUCTS, PRODUCT_MAP } from '../data/products';
import { formatINR } from '../utils/commerce';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from '../components/LuxuryImage';
import { ProductCard } from '../components/ProductCard';

export function ShoppingBagPage() {
  const {
    navigate,
    cart,
    bagSummary,
    setBagQuantity,
    removeItemFromBag,
  } = useStore();

  const bagItems = cart
    .map((item) => {
      const product = PRODUCT_MAP[item.slug];
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <div className="bg-white min-h-[75vh] pb-24 lg:pb-16">
      <section className="bg-warm-ivory border-b border-champagne/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
            Private Order Summary
          </p>
          <h1 className="mt-1.5 font-serif text-4xl sm:text-5xl text-heritage-green">
            Your Shopping Bag
          </h1>
          <p className="mt-2 text-sm text-charcoal-muted tabular-nums">
            {bagSummary.itemCount === 0
              ? 'No creations currently selected.'
              : `${bagSummary.itemCount} Creation${bagSummary.itemCount === 1 ? '' : 's'} reserved for insured transit or flagship salon handover.`}
          </p>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {bagItems.length === 0 ? (
          <div className="space-y-16">
            <div className="py-16 px-6 bg-warm-ivory/50 border border-champagne text-center rounded-[2px] max-w-2xl mx-auto">
              <ShoppingBag className="w-10 h-10 text-antique-gold mx-auto mb-4 stroke-[1.3]" />
              <h2 className="font-serif text-3xl text-heritage-green">
                Your Shopping Bag Is Empty
              </h2>
              <p className="mt-2.5 text-sm text-charcoal-muted leading-relaxed max-w-md mx-auto">
                Explore our hallmarked 22KT temple gold, uncut syndicate polki suites, and
                GIA-certified solitaires to curate your selection.
              </p>
              <button
                type="button"
                onClick={() => navigate('/all-jewellery', {})}
                className="mt-7 px-8 py-3.5 bg-heritage-green text-white hover:bg-heritage-green-deep text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center gap-2 transition-colors rounded-[2px] cursor-pointer"
              >
                <span>Explore Fine Jewellery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-antique-gold-dark font-semibold mb-2">
                Recommended Heirlooms
              </p>
              <h2 className="font-serif text-3xl text-heritage-green mb-6">
                Signature Creations
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {PRODUCTS.slice(0, 4).map((p) => (
                  <ProductCard key={p.slug} product={p} compact />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Cart Line Items */}
            <div className="lg:col-span-8 divide-y divide-champagne/80 border-t border-b border-champagne/80">
              {bagItems.map(({ product, quantity }) => (
                <div
                  key={product.slug}
                  data-testid={`bag-item-${product.slug}`}
                  className="py-6 flex flex-col sm:flex-row gap-5"
                >
                  <button
                    type="button"
                    onClick={() => navigate(`/product/${product.slug}`)}
                    className="w-28 sm:w-32 aspect-[4/5] bg-warm-ivory border border-champagne/60 shrink-0 overflow-hidden cursor-pointer"
                  >
                    <LuxuryImage
                      src={product.gallery[0].src}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold">
                          {product.collection}
                        </p>
                        <h2 className="mt-1 font-serif text-2xl text-heritage-green">
                          <button
                            type="button"
                            onClick={() => navigate(`/product/${product.slug}`)}
                            className="hover:underline text-left cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h2>
                        <p className="mt-1 text-xs text-charcoal-muted">
                          {product.metalLabel} · {product.purity}
                        </p>
                        <p className="mt-0.5 text-[11px] text-warm-grey tabular-nums">
                          {product.approxWeight} · SKU: {product.sku}
                        </p>
                      </div>

                      <div className="sm:text-right">
                        <p className="font-serif text-2xl text-charcoal tabular-nums">
                          {formatINR(product.price * quantity)}
                        </p>
                        {quantity > 1 && (
                          <p className="text-[11px] text-warm-grey tabular-nums">
                            {formatINR(product.price)} each
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <div className="inline-flex items-center border border-champagne rounded-[2px]">
                        <button
                          type="button"
                          onClick={() => setBagQuantity(product.slug, quantity - 1)}
                          aria-label={`Decrease quantity for ${product.name}`}
                          className="w-9 h-9 flex items-center justify-center text-charcoal hover:bg-warm-ivory cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-9 text-center text-sm font-semibold tabular-nums text-charcoal">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setBagQuantity(product.slug, quantity + 1)}
                          aria-label={`Increase quantity for ${product.name}`}
                          className="w-9 h-9 flex items-center justify-center text-charcoal hover:bg-warm-ivory cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItemFromBag(product.slug)}
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-warm-grey hover:text-semantic-error transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-warm-ivory border border-champagne p-6 sm:p-7 rounded-[2px] space-y-5">
              <h2 className="font-serif text-2xl text-heritage-green pb-3 border-b border-champagne">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-2 text-charcoal-muted">
                  <span>Subtotal (Excl. GST)</span>
                  <span data-testid="bag-subtotal" className="font-medium text-charcoal tabular-nums">
                    {formatINR(bagSummary.subtotalExclGst)}
                  </span>
                </div>
                <div className="flex justify-between gap-2 text-charcoal-muted">
                  <span>Indicative GST ({bagSummary.gstRatePercent}%)</span>
                  <span data-testid="bag-gst" className="font-medium text-charcoal tabular-nums">
                    {formatINR(bagSummary.gstAmount)}
                  </span>
                </div>
                <div className="flex justify-between gap-2 text-charcoal-muted">
                  <span>Insured Armoured Transit</span>
                  <span className="font-medium text-semantic-success">Complimentary</span>
                </div>
              </div>

              <div className="pt-4 border-t border-champagne flex items-baseline justify-between gap-2">
                <span className="text-xs uppercase tracking-[0.16em] font-semibold text-heritage-green">
                  Estimated Total
                </span>
                <span
                  data-testid="bag-total"
                  className="font-serif text-3xl text-heritage-green font-semibold tabular-nums"
                >
                  {formatINR(bagSummary.total)}
                </span>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  data-testid="proceed-checkout-btn"
                  onClick={() => navigate('/checkout')}
                  className="w-full py-4 bg-heritage-green text-white hover:bg-heritage-green-deep text-xs uppercase tracking-[0.18em] font-semibold transition-colors rounded-[2px] cursor-pointer"
                >
                  Proceed to Checkout
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/all-jewellery', {})}
                  className="w-full py-3.5 border border-heritage-green text-heritage-green hover:bg-white text-xs uppercase tracking-[0.16em] font-medium transition-colors rounded-[2px] cursor-pointer"
                >
                  Continue Exploring
                </button>
              </div>

              <div className="pt-4 border-t border-champagne/70 space-y-2.5 text-xs text-charcoal-muted">
                <p className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-antique-gold shrink-0 mt-0.5" />
                  <span>Every creation arrives with BIS HUID & itemized assay certificate.</span>
                </p>
                <p className="flex items-start gap-2">
                  <Truck className="w-4 h-4 text-antique-gold shrink-0 mt-0.5" />
                  <span>100% insured tamper-evident transit or private salon handover.</span>
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* Mobile Slim Sticky Checkout Bar */}
      {bagItems.length > 0 && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-champagne px-4 py-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-warm-grey">
              Total Incl. 3% GST
            </p>
            <p className="font-serif text-xl text-heritage-green font-semibold tabular-nums leading-none mt-0.5">
              {formatINR(bagSummary.total)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="px-6 py-3 bg-heritage-green text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-[2px] cursor-pointer"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
