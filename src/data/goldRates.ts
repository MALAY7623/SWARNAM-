export type GoldPurity = '24K' | '22K' | '18K';
export type GoldPeriod = 7 | 14 | 21 | 30;

export interface CityRateConfig {
  name: string;
  region: string;
  offset: number;
}

export const GOLD_CITIES: CityRateConfig[] = [
  { name: 'Ahmedabad', region: 'Gujarat', offset: 0 },
  { name: 'Mumbai', region: 'Maharashtra', offset: 25 },
  { name: 'Delhi', region: 'NCR', offset: 40 },
  { name: 'Bengaluru', region: 'Karnataka', offset: 15 },
  { name: 'Chennai', region: 'Tamil Nadu', offset: 55 },
  { name: 'Hyderabad', region: 'Telangana', offset: 20 },
  { name: 'Kolkata', region: 'West Bengal', offset: 30 },
  { name: 'Jaipur', region: 'Rajasthan', offset: 10 },
  { name: 'Pune', region: 'Maharashtra', offset: 25 },
  { name: 'Surat', region: 'Gujarat', offset: -5 },
];

export const GOLD_MONTH_LABELS = [
  'Reference Month 01 (30-Day Series)',
  'Reference Month 02 (30-Day Series)',
  'Reference Month 03 (Latest 30 Days)',
] as const;

// Exact 30-day illustrative 24K base series (per gram, INR) from the Svarnam Gold Rate reference
export const GOLD_BASE_SERIES: readonly (readonly number[])[] = [
  [
    7120, 7135, 7110, 7140, 7165, 7155, 7180, 7195, 7175, 7200,
    7215, 7205, 7230, 7245, 7225, 7260, 7275, 7255, 7285, 7300,
    7290, 7310, 7325, 7315, 7340, 7355, 7335, 7360, 7370, 7380,
  ],
  [
    7260, 7275, 7250, 7280, 7305, 7290, 7315, 7330, 7310, 7340,
    7355, 7345, 7370, 7385, 7365, 7395, 7410, 7390, 7420, 7435,
    7425, 7445, 7460, 7450, 7475, 7490, 7470, 7495, 7505, 7515,
  ],
  [
    7320, 7340, 7315, 7295, 7330, 7355, 7345, 7370, 7395, 7380,
    7410, 7425, 7405, 7435, 7450, 7440, 7465, 7480, 7470, 7495,
    7510, 7490, 7520, 7535, 7525, 7550, 7585, 7560, 7495, 7540,
  ],
];

export const PURITY_MULTIPLIER: Record<GoldPurity, number> = {
  '24K': 1,
  '22K': 0.916,
  '18K': 0.75,
};

export const PURITY_META: Record<
  GoldPurity,
  {
    code: string;
    fineness: string;
    hallmark: string;
    title: string;
    description: string;
    idealFor: string;
  }
> = {
  '24K': {
    code: '24K',
    fineness: '99.9% Pure Gold',
    hallmark: '999 Fine',
    title: 'Investment Bullion & Sovereign Coins',
    description:
      'Purest form of gold without alloy hardening. Naturally malleable and reserved for minted coins, bullion bars, and kundan foil.',
    idealFor: 'Gold coins, bullion bars, and auspicious gifting.',
  },
  '22K': {
    code: '22K',
    fineness: '91.6% Pure Gold',
    hallmark: 'BIS 916 HUID',
    title: 'Traditional & Heirloom Jewellery',
    description:
      'Blended with 8.4% precious alloy metals for structural durability while preserving rich saturated yellow lustre.',
    idealFor: 'Bridal haars, temple nakshi, kadas, mangalsutras, and jhumkas.',
  },
  '18K': {
    code: '18K',
    fineness: '75.0% Pure Gold',
    hallmark: 'BIS 750 HUID',
    title: 'Diamond Solitaires & Contemporary Fine',
    description:
      'Offers superior tensile strength to hold precision prongs and micro-pavé diamond settings securely over decades of wear.',
    idealFor: 'Solitaire rings, diamond line bracelets, and everyday modern jewellery.',
  },
};

export const GOLD_WEIGHT_UNITS = [
  { unit: '1 Gram', grams: 1, context: 'Standard daily benchmark quotation across Indian bullion desks' },
  { unit: '8 Grams (1 Sovereign / Pavan)', grams: 8, context: 'Traditional South Indian ceremonial gifting & coin measure' },
  { unit: '10 Grams', grams: 10, context: 'Primary national jewellery retail and bullion benchmark' },
  { unit: '11.66 Grams (1 Tola)', grams: 11.6638, context: 'Historic Indian heritage weight still used in heirloom appraisals' },
  { unit: '100 Grams', grams: 100, context: 'Family trousseau planning and wealth allocation benchmark' },
  { unit: '1 Kilogram (1,000 g)', grams: 1000, context: 'Institutional bullion and wholesale refinery settlement standard' },
];

export const MARKET_INFLUENCE_FACTORS = [
  {
    number: '01',
    title: 'International Spot Gold & USD/INR',
    description:
      'Because India imports the majority of its bullion, global London Bullion Market Association (LBMA) spot prices and rupee exchange rates move domestic rates daily.',
  },
  {
    number: '02',
    title: 'Import Duties & Local Bullion Levies',
    description:
      'Customs duty, agriculture infrastructure cess, and regional state transport costs account for the small ₹10–₹60 per gram variance across Indian cities.',
  },
  {
    number: '03',
    title: 'Festive & Wedding Season Demand',
    description:
      'Akshaya Tritiya, Dhanteras, and peak regional wedding calendars increase physical jewellery demand across Mumbai, Chennai, Ahmedabad, and Delhi.',
  },
  {
    number: '04',
    title: 'Central Bank Reserves & Real Yields',
    description:
      'Global inflation expectations, sovereign reserve accumulation, and central bank interest rate decisions shape medium-term bullion trends.',
  },
];

export const GOLD_RATE_FAQS = [
  {
    q: 'Why do gold rates differ slightly between Ahmedabad, Mumbai, Chennai, and Delhi?',
    a: 'Regional bullion association benchmarks, inter-state insured transport, local refinery spreads, and regional demand create small per-gram variances across major Indian cities.',
  },
  {
    q: 'Why is 22K gold preferred over 24K for Indian bridal and heirloom jewellery?',
    a: '24K gold (99.9% pure) is too soft to retain crisp filigree carving or hold gemstones securely. 22K (91.6% pure) combines vibrant traditional colour with lasting structural integrity.',
  },
  {
    q: 'Are making charges and GST included in the displayed per-gram gold rate?',
    a: 'No. Daily per-gram gold rates represent the metal benchmark only. Final jewellery billing clearly itemizes net gold weight × prevailing rate, craftsmanship making charges, gemstone value (if any), and 3% GST.',
  },
  {
    q: 'How does Svarnam verify purity during Old Gold Exchange?',
    a: 'Every exchange piece is tested transparently in front of you using a calibrated, non-destructive XRF karatmeter. We offer 100% value of the verified pure gold weight with zero hidden melting deductions.',
  },
  {
    q: 'What is a BIS 6-digit HUID hallmark code?',
    a: 'Hallmark Unique Identification (HUID) is a unique 6-character alphanumeric code laser-stamped on every Svarnam gold creation by a BIS-recognized assaying centre, independently verifiable on the BIS Care app.',
  },
  {
    q: 'Can I lock today’s gold rate for a custom bridal order?',
    a: 'Yes. Through our Private Bridal Salon consultation, patrons commissioning made-to-order trousseaus can lock the prevailing gold rate by placing an advance booking deposit.',
  },
  {
    q: 'How is gemstone or pearl weight accounted for in Polki and Kundan jewellery?',
    a: 'Every Svarnam invoice explicitly separates gross weight, stone/pearl weight, and net gold weight so you pay the gold rate strictly on the verified gold content.',
  },
  {
    q: 'Does 18K gold carry resale and exchange value?',
    a: 'Yes. Hallmarked 18K (750) gold is valued at 75% of the prevailing 24K benchmark rate, and certified Svarnam natural diamonds qualify for transparent lifetime exchange and upgrade.',
  },
  {
    q: 'Are the gold rates displayed on this page live market feeds?',
    a: 'The figures shown here are structured illustrative reference rates designed for transparent planning and purity comparison. Confirm the live spot rate with our salon concierge at the time of invoicing.',
  },
  {
    q: 'How can I request a personalised quotation or gold exchange appraisal?',
    a: 'Submit the Gold Rate Callback form on this page or book a Private Salon Appointment to receive a tailored weight and rate breakdown from a senior Svarnam specialist.',
  },
];
