import React, { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Landmark,
  MapPin,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { FLAGSHIP_SALONS, PRODUCT_MAP } from '../data/products';
import {
  formatINR,
  validateCheckoutForm,
  type BagSummary,
  type CheckoutFormValues,
} from '../utils/commerce';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from '../components/LuxuryImage';

interface ConfirmedOrderSnapshot {
  orderRef: string;
  customerName: string;
  email: string;
  deliverySummary: string;
  paymentLabel: string;
  items: { name: string; quantity: number; lineTotal: number; sku: string }[];
  summary: BagSummary;
}

export function CheckoutPage() {
  const { navigate, cart, bagSummary, clearBag } = useStore();

  const [values, setValues] = useState<CheckoutFormValues>({
    fullName: '',
    mobile: '',
    email: '',
    deliveryMethod: 'insured-home',
    salonCity: FLAGSHIP_SALONS[0].city,
    streetAddress: '',
    city: '',
    pinCode: '',
    paymentMethod: 'upi-rtgs',
    acceptedTerms: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormValues, string>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrderSnapshot | null>(null);

  const bagItems = cart
    .map((item) => {
      const product = PRODUCT_MAP[item.slug];
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const updateField = <K extends keyof CheckoutFormValues>(
    field: K,
    val: CheckoutFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const orderRef = `SVR-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const snapshot: ConfirmedOrderSnapshot = {
      orderRef,
      customerName: values.fullName.trim(),
      email: values.email.trim(),
      deliverySummary:
        values.deliveryMethod === 'insured-home'
          ? `Insured Armoured Delivery · ${values.streetAddress.trim()}, ${values.city.trim()} – ${values.pinCode.trim()}`
          : `Private Flagship Salon Handover · ${values.salonCity}`,
      paymentLabel:
        values.paymentMethod === 'upi-rtgs'
          ? 'UPI / NetBanking / RTGS Transfer'
          : 'Credit / Debit Card',
      items: bagItems.map((entry) => ({
        name: entry.product.name,
        quantity: entry.quantity,
        lineTotal: entry.product.price * entry.quantity,
        sku: entry.product.sku,
      })),
      summary: { ...bagSummary },
    };

    setConfirmedOrder(snapshot);
    clearBag();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Order Confirmation State
  if (confirmedOrder) {
    return (
      <div className="bg-warm-ivory/40 min-h-[80vh] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div
          data-testid="order-confirmation-card"
          className="max-w-2xl mx-auto bg-white border border-champagne p-6 sm:p-10 rounded-[2px]"
        >
          <div className="text-center pb-7 border-b border-champagne/80">
            <CheckCircle2 className="w-12 h-12 text-semantic-success mx-auto mb-4 stroke-[1.4]" />
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
              Order Reserved & Confirmed
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-heritage-green">
              Thank You, {confirmedOrder.customerName}
            </h1>
            <p className="mt-2.5 text-sm text-charcoal-muted leading-relaxed">
              Your Svarnam creation order has been registered. An itemized BIS HUID assay preview
              and dispatch dossier have been prepared for{' '}
              <strong className="text-charcoal">{confirmedOrder.email}</strong>.
            </p>
          </div>

          <div className="py-6 space-y-3 text-sm border-b border-champagne/80">
            <div className="flex justify-between gap-4">
              <span className="text-warm-grey">Order Reference</span>
              <span
                data-testid="confirmed-order-ref"
                className="font-semibold text-heritage-green tabular-nums"
              >
                {confirmedOrder.orderRef}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-warm-grey">Handover Method</span>
              <span className="text-right text-charcoal font-medium max-w-xs">
                {confirmedOrder.deliverySummary}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-warm-grey">Payment Selection</span>
              <span className="text-charcoal font-medium">{confirmedOrder.paymentLabel}</span>
            </div>
          </div>

          <div className="py-6 border-b border-champagne/80">
            <p className="text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-semibold mb-3">
              Confirmed Creations
            </p>
            <div className="space-y-2.5 text-sm">
              {confirmedOrder.items.map((item) => (
                <div key={item.sku} className="flex justify-between gap-4">
                  <span className="text-charcoal">
                    {item.name}{' '}
                    <span className="text-warm-grey tabular-nums">× {item.quantity}</span>
                  </span>
                  <span className="font-medium text-charcoal tabular-nums">
                    {formatINR(item.lineTotal)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-champagne/60 space-y-1.5 text-xs">
              <div className="flex justify-between text-charcoal-muted">
                <span>Subtotal (Excl. GST)</span>
                <span className="tabular-nums">
                  {formatINR(confirmedOrder.summary.subtotalExclGst)}
                </span>
              </div>
              <div className="flex justify-between text-charcoal-muted">
                <span>GST (3%)</span>
                <span className="tabular-nums">{formatINR(confirmedOrder.summary.gstAmount)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-heritage-green pt-1.5">
                <span>Total Confirmed</span>
                <span className="tabular-nums">{formatINR(confirmedOrder.summary.total)}</span>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => navigate('/all-jewellery', {})}
              className="flex-1 py-3.5 bg-heritage-green text-white hover:bg-heritage-green-deep text-xs uppercase tracking-[0.16em] font-semibold transition-colors rounded-[2px] cursor-pointer"
            >
              Explore More Creations
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex-1 py-3.5 border border-heritage-green text-heritage-green hover:bg-warm-ivory text-xs uppercase tracking-[0.16em] font-semibold transition-colors rounded-[2px] cursor-pointer"
            >
              Return to Svarnam Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Guard when bag is empty on direct navigation to /checkout
  if (bagItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-heritage-green">Your Shopping Bag Is Empty</h1>
        <p className="mt-2 text-sm text-charcoal-muted">
          Add a Svarnam creation to your bag before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={() => navigate('/all-jewellery', {})}
          className="mt-6 px-7 py-3.5 bg-heritage-green text-white text-xs uppercase tracking-[0.16em] rounded-[2px] cursor-pointer"
        >
          Browse Fine Jewellery
        </button>
      </div>
    );
  }

  return (
    <div className="bg-warm-ivory/35 min-h-[80vh] py-8 lg:py-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold-dark font-semibold">
            Insured Handover & Billing
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl text-heritage-green">
            Complete Your Svarnam Order
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left: 3-Step Checkout Forms */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Customer Details */}
            <section className="bg-white border border-champagne/80 p-6 sm:p-7 rounded-[2px] space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-champagne/60">
                <span className="font-serif text-xl text-antique-gold tabular-nums">01</span>
                <h2 className="font-serif text-2xl text-heritage-green">Patron Details</h2>
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5"
                >
                  Full Name (For BIS Assay Invoice) *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={values.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="e.g. Ananya Deshmukh"
                  className={`w-full px-3.5 py-2.5 bg-white border text-sm text-charcoal rounded-[2px] ${
                    errors.fullName ? 'border-semantic-error' : 'border-champagne'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-semantic-error" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkout-mobile"
                    className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="checkout-mobile"
                    type="tel"
                    value={values.mobile}
                    onChange={(e) => updateField('mobile', e.target.value)}
                    placeholder="+91 98201 12233"
                    className={`w-full px-3.5 py-2.5 bg-white border text-sm text-charcoal rounded-[2px] ${
                      errors.mobile ? 'border-semantic-error' : 'border-champagne'
                    }`}
                  />
                  {errors.mobile && (
                    <p className="mt-1 text-xs text-semantic-error" role="alert">
                      {errors.mobile}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="ananya@domain.in"
                    className={`w-full px-3.5 py-2.5 bg-white border text-sm text-charcoal rounded-[2px] ${
                      errors.email ? 'border-semantic-error' : 'border-champagne'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-semantic-error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Step 2: Delivery & Handover */}
            <section className="bg-white border border-champagne/80 p-6 sm:p-7 rounded-[2px] space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-champagne/60">
                <span className="font-serif text-xl text-antique-gold tabular-nums">02</span>
                <h2 className="font-serif text-2xl text-heritage-green">Delivery & Handover</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label
                  className={`p-4 border cursor-pointer rounded-[2px] transition-colors ${
                    values.deliveryMethod === 'insured-home'
                      ? 'border-heritage-green bg-warm-ivory/60'
                      : 'border-champagne hover:border-antique-gold'
                  }`}
                >
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={values.deliveryMethod === 'insured-home'}
                    onChange={() => updateField('deliveryMethod', 'insured-home')}
                    className="sr-only"
                  />
                  <div className="flex items-center gap-2 text-heritage-green font-medium text-sm">
                    <Truck className="w-4 h-4 text-antique-gold" />
                    <span>Insured Home Delivery</span>
                  </div>
                  <p className="mt-1 text-xs text-charcoal-muted">
                    Complimentary armoured courier with verified signature handover.
                  </p>
                </label>

                <label
                  className={`p-4 border cursor-pointer rounded-[2px] transition-colors ${
                    values.deliveryMethod === 'salon-collection'
                      ? 'border-heritage-green bg-warm-ivory/60'
                      : 'border-champagne hover:border-antique-gold'
                  }`}
                >
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={values.deliveryMethod === 'salon-collection'}
                    onChange={() => updateField('deliveryMethod', 'salon-collection')}
                    className="sr-only"
                  />
                  <div className="flex items-center gap-2 text-heritage-green font-medium text-sm">
                    <MapPin className="w-4 h-4 text-antique-gold" />
                    <span>Flagship Salon Collection</span>
                  </div>
                  <p className="mt-1 text-xs text-charcoal-muted">
                    Private white-glove presentation & live XRF purity inspection.
                  </p>
                </label>
              </div>

              {values.deliveryMethod === 'insured-home' ? (
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5"
                    >
                      Street Address & Landmark *
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      value={values.streetAddress}
                      onChange={(e) => updateField('streetAddress', e.target.value)}
                      placeholder="Apartment, Street, Locality"
                      className={`w-full px-3.5 py-2.5 bg-white border text-sm text-charcoal rounded-[2px] ${
                        errors.streetAddress ? 'border-semantic-error' : 'border-champagne'
                      }`}
                    />
                    {errors.streetAddress && (
                      <p className="mt-1 text-xs text-semantic-error" role="alert">
                        {errors.streetAddress}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="checkout-city"
                        className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5"
                      >
                        City *
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        value={values.city}
                        onChange={(e) => updateField('city', e.target.value)}
                        placeholder="e.g. Mumbai"
                        className={`w-full px-3.5 py-2.5 bg-white border text-sm text-charcoal rounded-[2px] ${
                          errors.city ? 'border-semantic-error' : 'border-champagne'
                        }`}
                      />
                      {errors.city && (
                        <p className="mt-1 text-xs text-semantic-error" role="alert">
                          {errors.city}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-pin"
                        className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5"
                      >
                        6-Digit PIN Code *
                      </label>
                      <input
                        id="checkout-pin"
                        type="text"
                        maxLength={6}
                        value={values.pinCode}
                        onChange={(e) => updateField('pinCode', e.target.value)}
                        placeholder="400001"
                        className={`w-full px-3.5 py-2.5 bg-white border text-sm text-charcoal tabular-nums rounded-[2px] ${
                          errors.pinCode ? 'border-semantic-error' : 'border-champagne'
                        }`}
                      />
                      {errors.pinCode && (
                        <p className="mt-1 text-xs text-semantic-error" role="alert">
                          {errors.pinCode}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="checkout-salon"
                    className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5"
                  >
                    Select Preferred Svarnam Flagship Salon *
                  </label>
                  <select
                    id="checkout-salon"
                    value={values.salonCity}
                    onChange={(e) => updateField('salonCity', e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-champagne text-sm text-charcoal rounded-[2px]"
                  >
                    {FLAGSHIP_SALONS.map((s) => (
                      <option key={s.city} value={s.city}>
                        {s.city} — {s.hours}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </section>

            {/* Step 3: Payment Preference */}
            <section className="bg-white border border-champagne/80 p-6 sm:p-7 rounded-[2px] space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-champagne/60">
                <span className="font-serif text-xl text-antique-gold tabular-nums">03</span>
                <h2 className="font-serif text-2xl text-heritage-green">Payment Preference</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label
                  className={`p-4 border cursor-pointer rounded-[2px] transition-colors ${
                    values.paymentMethod === 'upi-rtgs'
                      ? 'border-heritage-green bg-warm-ivory/60'
                      : 'border-champagne hover:border-antique-gold'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={values.paymentMethod === 'upi-rtgs'}
                    onChange={() => updateField('paymentMethod', 'upi-rtgs')}
                    className="sr-only"
                  />
                  <div className="flex items-center gap-2 text-heritage-green font-medium text-sm">
                    <Landmark className="w-4 h-4 text-antique-gold" />
                    <span>UPI / NetBanking / RTGS</span>
                  </div>
                  <p className="mt-1 text-xs text-charcoal-muted">
                    Recommended for high-value fine jewellery settlement with zero card surcharge.
                  </p>
                </label>

                <label
                  className={`p-4 border cursor-pointer rounded-[2px] transition-colors ${
                    values.paymentMethod === 'card'
                      ? 'border-heritage-green bg-warm-ivory/60'
                      : 'border-champagne hover:border-antique-gold'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={values.paymentMethod === 'card'}
                    onChange={() => updateField('paymentMethod', 'card')}
                    className="sr-only"
                  />
                  <div className="flex items-center gap-2 text-heritage-green font-medium text-sm">
                    <CreditCard className="w-4 h-4 text-antique-gold" />
                    <span>Credit / Debit Card</span>
                  </div>
                  <p className="mt-1 text-xs text-charcoal-muted">
                    Visa, Mastercard, RuPay & American Express supported with 3DS verification.
                  </p>
                </label>
              </div>

              <label className="flex items-start gap-3 pt-3 cursor-pointer">
                <input
                  id="checkout-terms"
                  type="checkbox"
                  checked={values.acceptedTerms}
                  onChange={(e) => updateField('acceptedTerms', e.target.checked)}
                  className="mt-1 w-4 h-4 accent-heritage-green"
                />
                <span className="text-xs text-charcoal-muted leading-relaxed">
                  I confirm the billing details above and accept Svarnam’s BIS HUID hallmark assay,
                  insured transit policy, and 100% lifetime gold exchange terms.
                </span>
              </label>
              {errors.acceptedTerms && (
                <p className="text-xs text-semantic-error" role="alert">
                  {errors.acceptedTerms}
                </p>
              )}
            </section>
          </div>

          {/* Right: Live Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-champagne p-6 sm:p-7 rounded-[2px] space-y-5">
            <h2 className="font-serif text-2xl text-heritage-green pb-3 border-b border-champagne/70">
              Order Summary ({bagSummary.itemCount})
            </h2>

            <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
              {bagItems.map(({ product, quantity }) => (
                <div key={product.slug} className="flex gap-3.5 items-center">
                  <div className="w-16 h-20 bg-warm-ivory border border-champagne/60 shrink-0 overflow-hidden">
                    <LuxuryImage
                      src={product.gallery[0].src}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-lg text-heritage-green truncate">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-warm-grey">
                      {product.metalLabel} · Qty {quantity}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-charcoal tabular-nums shrink-0">
                    {formatINR(product.price * quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-champagne/70 space-y-2.5 text-sm">
              <div className="flex justify-between text-charcoal-muted">
                <span>Subtotal (Excl. GST)</span>
                <span className="tabular-nums text-charcoal font-medium">
                  {formatINR(bagSummary.subtotalExclGst)}
                </span>
              </div>
              <div className="flex justify-between text-charcoal-muted">
                <span>GST (3%)</span>
                <span className="tabular-nums text-charcoal font-medium">
                  {formatINR(bagSummary.gstAmount)}
                </span>
              </div>
              <div className="flex justify-between text-charcoal-muted">
                <span>Insured Transit Delivery</span>
                <span className="text-semantic-success font-medium">Complimentary</span>
              </div>
            </div>

            <div className="pt-4 border-t border-champagne flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.16em] font-semibold text-heritage-green">
                Payable Total
              </span>
              <span className="font-serif text-3xl text-heritage-green font-semibold tabular-nums">
                {formatINR(bagSummary.total)}
              </span>
            </div>

            <button
              type="submit"
              data-testid="confirm-order-btn"
              className="w-full py-4 bg-heritage-green text-white hover:bg-heritage-green-deep text-xs uppercase tracking-[0.18em] font-semibold transition-colors rounded-[2px] cursor-pointer"
            >
              Confirm Insured Order
            </button>

            <p className="text-[11px] text-warm-grey flex items-start gap-2 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-antique-gold shrink-0 mt-0.5" />
              <span>
                Final invoice carries individual 6-digit BIS HUID hallmark verification and full
                transit coverage until signed handover.
              </span>
            </p>
          </aside>
        </form>
      </div>
    </div>
  );
}
