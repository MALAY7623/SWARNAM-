import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, PRODUCT_MAP } from '../data/products';
import {
  addToCartState,
  calculateBagSummary,
  calculateGoldExchangeValue,
  computeGoldRateSeries,
  filterAndSortProducts,
  formatINR,
  removeFromCart,
  updateCartQuantity,
  validateCheckoutForm,
  type CheckoutFormValues,
} from './commerce';

describe('formatINR', () => {
  it('formats Indian lakh and crore groupings cleanly', () => {
    assert.equal(formatINR(94000), '₹94,000');
    assert.equal(formatINR(285000), '₹2,85,000');
    assert.equal(formatINR(1250000), '₹12,50,000');
    assert.equal(formatINR(0), '₹0');
    assert.equal(formatINR(-450), '-₹450');
  });
});

describe('Shopping Bag state & 3% GST summary', () => {
  it('adds, merges, updates, and removes cart items correctly', () => {
    let cart = addToCartState([], 'kaveri-nakshi-haar', 1);
    assert.deepEqual(cart, [{ slug: 'kaveri-nakshi-haar', quantity: 1 }]);

    cart = addToCartState(cart, 'kaveri-nakshi-haar', 2);
    assert.deepEqual(cart, [{ slug: 'kaveri-nakshi-haar', quantity: 3 }]);

    cart = updateCartQuantity(cart, 'kaveri-nakshi-haar', 2);
    assert.equal(cart[0].quantity, 2);

    cart = addToCartState(cart, 'aanya-mangalsutra', 1);
    assert.equal(cart.length, 2);

    cart = removeFromCart(cart, 'kaveri-nakshi-haar');
    assert.deepEqual(cart, [{ slug: 'aanya-mangalsutra', quantity: 1 }]);

    cart = updateCartQuantity(cart, 'aanya-mangalsutra', 0);
    assert.deepEqual(cart, []);
  });

  it('calculates subtotal, 3% GST, and total accurately', () => {
    const cart = [
      { slug: 'kaveri-nakshi-haar', quantity: 1 }, // 285,000
      { slug: 'aanya-mangalsutra', quantity: 2 }, // 188,000
    ];
    const summary = calculateBagSummary(cart, PRODUCT_MAP);
    assert.equal(summary.itemCount, 3);
    assert.equal(summary.subtotalExclGst, 473000);
    assert.equal(summary.gstAmount, 14190); // 3% of 473,000
    assert.equal(summary.total, 487190);
  });

  it('handles empty bag cleanly', () => {
    const summary = calculateBagSummary([], PRODUCT_MAP);
    assert.equal(summary.itemCount, 0);
    assert.equal(summary.subtotalExclGst, 0);
    assert.equal(summary.gstAmount, 0);
    assert.equal(summary.total, 0);
  });
});

describe('Catalogue filtering and sorting', () => {
  it('filters by category, metal, price range, occasion, and search query', () => {
    const necklaces = filterAndSortProducts(PRODUCTS, { category: 'Necklaces & Haars' });
    assert.equal(necklaces.length, 2);

    const polki = filterAndSortProducts(PRODUCTS, { metal: 'Polki & Jadau' });
    assert.equal(polki.length, 2);

    const under15L = filterAndSortProducts(PRODUCTS, { priceRange: 'under-1.5L' });
    assert.ok(under15L.every((p) => p.price < 150000));
    assert.equal(under15L.length, 2);

    const search = filterAndSortProducts(PRODUCTS, { searchQuery: 'emerald' });
    assert.ok(search.some((p) => p.slug === 'zaveri-emerald-jhumkas'));
  });

  it('sorts by price ascending and descending', () => {
    const asc = filterAndSortProducts(PRODUCTS, { sort: 'price-asc' });
    assert.equal(asc[0].slug, 'aanya-mangalsutra');
    assert.equal(asc[asc.length - 1].slug, 'rajwada-rani-haar');

    const desc = filterAndSortProducts(PRODUCTS, { sort: 'price-desc' });
    assert.equal(desc[0].slug, 'rajwada-rani-haar');
    assert.equal(desc[desc.length - 1].slug, 'aanya-mangalsutra');
  });
});

describe('Gold Exchange Estimator', () => {
  it('computes pure gold weight and indicative exchange value for 22KT and 18KT', () => {
    const res22 = calculateGoldExchangeValue(20, '22KT', 7540);
    assert.equal(res22.ratePerGram, Math.round(7540 * 0.916));
    assert.equal(res22.pureWeightGrams, 18.32);
    assert.equal(res22.estimatedValue, 20 * res22.ratePerGram);

    const resZero = calculateGoldExchangeValue(0, '18KT', 7540);
    assert.equal(resZero.estimatedValue, 0);
  });
});

describe('Gold Rate Today analytics', () => {
  it('applies city offset, purity multiplier, and period window accurately', () => {
    // Mumbai offset +25, Month 03 (index 2) latest 24K base = 7540 -> 7565
    const mumbai24 = computeGoldRateSeries(25, '24K', 2, 30);
    assert.equal(mumbai24.points.length, 30);
    assert.equal(mumbai24.latest, 7565);
    assert.ok(mumbai24.high >= mumbai24.latest);
    assert.ok(mumbai24.low <= mumbai24.latest);

    // 22K for 7D window
    const mumbai22Short = computeGoldRateSeries(25, '22K', 2, 7);
    assert.equal(mumbai22Short.points.length, 7);
    assert.equal(mumbai22Short.latest, Math.round(7565 * 0.916));
  });
});

describe('Checkout Form Validation', () => {
  const baseValid: CheckoutFormValues = {
    fullName: 'Ananya Deshmukh',
    mobile: '9820112233',
    email: 'ananya@example.com',
    deliveryMethod: 'insured-home',
    salonCity: 'Mumbai — Kala Ghoda Flagship',
    streetAddress: '402 Malabar Hill Residency, Walkeshwar Road',
    city: 'Mumbai',
    pinCode: '400006',
    paymentMethod: 'upi-rtgs',
    acceptedTerms: true,
  };

  it('passes for complete insured home delivery form', () => {
    const res = validateCheckoutForm(baseValid);
    assert.equal(res.valid, true);
    assert.deepEqual(res.errors, {});
  });

  it('flags missing fields and invalid PIN code', () => {
    const res = validateCheckoutForm({
      ...baseValid,
      fullName: '',
      mobile: '123',
      email: 'not-an-email',
      pinCode: '4000',
      acceptedTerms: false,
    });
    assert.equal(res.valid, false);
    assert.ok(res.errors.fullName);
    assert.ok(res.errors.mobile);
    assert.ok(res.errors.email);
    assert.ok(res.errors.pinCode);
    assert.ok(res.errors.acceptedTerms);
  });

  it('allows salon collection without home street address', () => {
    const res = validateCheckoutForm({
      ...baseValid,
      deliveryMethod: 'salon-collection',
      streetAddress: '',
      city: '',
      pinCode: '',
    });
    assert.equal(res.valid, true);
  });
});
