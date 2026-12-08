import { SVARNAM_ASSETS } from './assets';

export type JewelleryCategory =
  | 'Necklaces & Haars'
  | 'Earrings & Jhumkas'
  | 'Rings & Solitaires'
  | 'Bangles & Bracelets'
  | 'Mangalsutra'
  | 'Traditional & Bridal';

export type MetalFilter = '22KT Gold' | '18KT Diamond' | 'Polki & Jadau';

export type OccasionType =
  | 'Bridal & Trousseau'
  | 'Festive & Ceremonial'
  | 'Everyday Fine'
  | 'Milestones & Gifting';

export interface ProductGalleryImage {
  readonly index: number;
  readonly label: string;
  readonly alt: string;
  readonly src: string;
  readonly cropClass?: string;
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  collection: string;
  category: JewelleryCategory;
  metalLabel: string;
  metalFilter: MetalFilter;
  purity: string;
  price: number;
  approxWeight: string;
  hallmark: string;
  availability: string;
  occasions: OccasionType[];
  shortDescription: string;
  storyHeading: string;
  storyBody: string;
  craftHeading: string;
  craftBody: string;
  craftSpecs: {
    label: string;
    value: string;
  }[];
  stylingBody: string;
  careNote: string;
  deliveryNote: string;
  gallery: readonly ProductGalleryImage[];
  pairings: string[];
  featuredOrder: number;
  releaseOrder: number;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'kaveri-nakshi-haar',
    sku: 'SVR-NK-2201',
    name: 'Kaveri Nakshi Haar',
    collection: 'Kaveri Temple Collection',
    category: 'Necklaces & Haars',
    metalLabel: '22KT Yellow Gold',
    metalFilter: '22KT Gold',
    purity: '22KT (91.6%) BIS HUID',
    price: 285000,
    approxWeight: '34.60 g (Net Gold)',
    hallmark: 'BIS 916 HUID Hallmarked',
    availability: 'Available at Flagship Salons & Insured Dispatch',
    occasions: ['Bridal & Trousseau', 'Festive & Ceremonial'],
    shortDescription:
      'Handcrafted in antique-finished 22KT gold with deep-relief filigree motifs and freshwater pearl drops, finished with an adjustable silk-braided dori.',
    storyHeading: 'Temple Colonnades Translated into Gold',
    storyBody:
      'Inspired by the rhythmic stone carvings of South Indian temple corridors, the Kaveri Nakshi Haar balances sculptural presence with fluid drape across the collarbone. Each articulated gold tablet carries hand-chased temple flora that softens gracefully against silk.',
    craftHeading: 'Every Surface Finished by Hand',
    craftBody:
      'Each medallion is individually embossed and articulated by master karigars so the haar follows the natural curve of the neck without stiffness, while clustered freshwater pearl drops lend a calm luminous border.',
    craftSpecs: [
      { label: 'Metal & Purity', value: '22KT (916) Antique Yellow Gold' },
      { label: 'Craft Technique', value: 'Deep-Relief Nakshi & Hand Granulation' },
      { label: 'Karigar Hours', value: '140+ Hours of Atelier Handwork' },
      { label: 'Clasp & Drape', value: 'Hand-braided silk dori with 22KT gold tassels' },
    ],
    stylingBody:
      'Pair with Kanjeevaram or Banarasi silk sarees in ivory, forest green, or deep crimson for weddings, muhurtham rituals, and milestone family gatherings.',
    careNote:
      'Store flat in the signature Svarnam suede-lined heritage box, away from perfumes and hairspray. Complimentary ultrasonic cleaning and antique-polish refresh available across all salons.',
    deliveryNote:
      'Complimentary tamper-evident, 100% insured armoured courier delivery across India within 5–7 business days, or private white-glove salon handover.',
    gallery: SVARNAM_ASSETS.products['kaveri-nakshi-haar'],
    pairings: [
      'zaveri-emerald-jhumkas',
      'surya-carved-kada-pair',
      'virasat-polki-suite',
      'rajwada-rani-haar',
    ],
    featuredOrder: 1,
    releaseOrder: 6,
  },
  {
    slug: 'zaveri-emerald-jhumkas',
    sku: 'SVR-ER-2204',
    name: 'Zaveri Emerald Jhumkas',
    collection: 'Zaveri Heritage Collection',
    category: 'Earrings & Jhumkas',
    metalLabel: '22KT Yellow Gold',
    metalFilter: '22KT Gold',
    purity: '22KT (91.6%) BIS HUID',
    price: 118500,
    approxWeight: '14.20 g (Net Gold)',
    hallmark: 'BIS 916 HUID Hallmarked',
    availability: 'In Stock — Ready for Insured Dispatch',
    occasions: ['Festive & Ceremonial', 'Bridal & Trousseau', 'Milestones & Gifting'],
    shortDescription:
      'Classic bell-shaped 22KT gold jhumkas accented with hand-strung Zambian emerald bead drops and fine granulation along the dome.',
    storyHeading: 'Movement, Sound & Royal Proportion',
    storyBody:
      'Designed to frame the jawline with graceful movement, the Zaveri Emerald Jhumkas unite warm antique 22KT gold domes with cool deep-green emerald bead fringes reminiscent of nineteenth-century Zaveri Bazaar heirlooms.',
    craftHeading: 'Balanced Architecture for All-Evening Comfort',
    craftBody:
      'Fine gold wirework and microscopic rava granulation catch ambient candlelight with every turn, while weight-balanced Bombay screw-back posts ensure effortless wear from ceremony to reception.',
    craftSpecs: [
      { label: 'Metal & Purity', value: '22KT (916) Yellow Gold' },
      { label: 'Gemstone Accent', value: 'Natural Hand-Strung Emerald Drops' },
      { label: 'Craft Technique', value: 'Rava Granulation & Filigree Dome Work' },
      { label: 'Closure', value: 'Reinforced Bombay Screw Post with Cushion Clip' },
    ],
    stylingBody:
      'Wear solo with a high-neck silk kurta or handloom organza saree, or pair alongside a close-fitting heritage haar for festive evenings and sangeet ceremonies.',
    careNote:
      'Wipe gently with a dry lint-free chamois after wear and avoid immersing natural emerald beads in liquid cleaners.',
    deliveryNote:
      'Dispatched in 3–5 business days with full transit insurance, BIS HUID invoice, and lifetime exchange certificate.',
    gallery: SVARNAM_ASSETS.products['zaveri-emerald-jhumkas'],
    pairings: [
      'kaveri-nakshi-haar',
      'noor-solitaire-ring',
      'surya-carved-kada-pair',
      'aanya-mangalsutra',
    ],
    featuredOrder: 2,
    releaseOrder: 7,
  },
  {
    slug: 'noor-solitaire-ring',
    sku: 'SVR-RG-1802',
    name: 'Noor Solitaire Ring',
    collection: 'Noor Solitaire Collection',
    category: 'Rings & Solitaires',
    metalLabel: '18KT Gold & Diamond',
    metalFilter: '18KT Diamond',
    purity: '18KT (75.0%) & GIA Certified',
    price: 192000,
    approxWeight: '3.85 g · 1.02 ct Emerald-Cut',
    hallmark: 'BIS 750 HUID & GIA / IGI Certified',
    availability: 'Crafted to Ring Size (7–10 Business Days)',
    occasions: ['Milestones & Gifting', 'Everyday Fine', 'Bridal & Trousseau'],
    shortDescription:
      'An architectural emerald-cut diamond solitaire set in warm 18KT yellow gold with a refined four-claw open gallery for luminous light return.',
    storyHeading: 'Architectural Clarity in Step-Cut Light',
    storyBody:
      'The Noor Solitaire Ring celebrates quiet geometry—an elongated emerald-cut natural diamond (VVS2 clarity, F colour) framed by a slender, comfort-fit 18KT yellow gold shank that honours clarity over ornament.',
    craftHeading: 'Open-Gallery Precision Setting',
    craftBody:
      'Open cathedral gallery architecture allows natural light to enter from beneath the pavilion, creating crisp hall-of-mirrors reflections without bulk while sitting flush against a wedding band.',
    craftSpecs: [
      { label: 'Metal & Purity', value: '18KT (750) Hallmarked Yellow Gold' },
      { label: 'Centre Diamond', value: '1.02 ct Emerald-Cut Natural Diamond (F / VVS2)' },
      { label: 'Certification', value: 'Independent GIA Dossier & Svarnam Assay Card' },
      { label: 'Ring Sizing', value: 'Complimentary one-time bespoke resizing' },
    ],
    stylingBody:
      'Conceived as an heirloom engagement or personal milestone solitaire that stacks seamlessly beside a plain 18KT gold band or the Ruhani Line Bracelet.',
    careNote:
      'Clean gently in lukewarm mild soap water with a soft brush to preserve step-cut facet brilliance. Annual prong inspection is complimentary at every Svarnam salon.',
    deliveryNote:
      'Delivered via insured armoured logistics with original GIA certificate, sealed purity assay, and lifetime upgrade eligibility.',
    gallery: SVARNAM_ASSETS.products['noor-solitaire-ring'],
    pairings: [
      'ruhani-line-bracelet',
      'aanya-mangalsutra',
      'zaveri-emerald-jhumkas',
      'kaveri-nakshi-haar',
    ],
    featuredOrder: 3,
    releaseOrder: 8,
  },
  {
    slug: 'surya-carved-kada-pair',
    sku: 'SVR-BG-2207',
    name: 'Surya Carved Kada Pair',
    collection: 'Surya Heritage Collection',
    category: 'Bangles & Bracelets',
    metalLabel: '22KT Yellow Gold',
    metalFilter: '22KT Gold',
    purity: '22KT (91.6%) BIS HUID',
    price: 340000,
    approxWeight: '41.80 g (Pair Net Gold)',
    hallmark: 'BIS 916 HUID Hallmarked',
    availability: 'Available in Sizes 2.2 – 2.8 at Salons',
    occasions: ['Bridal & Trousseau', 'Festive & Ceremonial'],
    shortDescription:
      'Matched sculptural 22KT gold heritage kadas featuring deep solar relief carving, satin-burnished comfort rims, and concealed screw-pin hinges.',
    storyHeading: 'Ceremonial Strength on the Wrist',
    storyBody:
      'Rooted in traditional Gujarati and Rajasthani bridal kadas passed from mother to daughter, the Surya pair carries substantial 22KT gold presence balanced by clean chamfered edges and timeless symmetry.',
    craftHeading: 'Hand-Chased Relief & Concealed Hinges',
    craftBody:
      'Deeply chased floral and solar crests contrast against a satin-burnished inner band, secured with a discreet screw-pin hinge that opens effortlessly without distorting the circular silhouette.',
    craftSpecs: [
      { label: 'Metal & Purity', value: '22KT (916) Solid Yellow Gold (Matched Pair)' },
      { label: 'Craft Technique', value: 'Deep Chisel Relief & Antique Burnishing' },
      { label: 'Karigar Hours', value: '165+ Hours per Matched Pair' },
      { label: 'Opening Mechanism', value: 'Concealed Screw-Pin Hinge with Safety Catch' },
    ],
    stylingBody:
      'Wear a single kada beside a classic gold dress watch for contemporary formalwear, or wear the matched pair framing glass or silk bridal bangles for wedding rituals.',
    careNote:
      'Store each kada in its individual velvet compartment to protect crisp carved ridges from friction.',
    deliveryNote:
      'Complimentary insured transit nationwide with full weight-breakup invoice and 100% value exchange promise.',
    gallery: SVARNAM_ASSETS.products['surya-carved-kada-pair'],
    pairings: [
      'kaveri-nakshi-haar',
      'zaveri-emerald-jhumkas',
      'virasat-polki-suite',
      'aanya-mangalsutra',
    ],
    featuredOrder: 4,
    releaseOrder: 5,
  },
  {
    slug: 'aanya-mangalsutra',
    sku: 'SVR-MS-2209',
    name: 'Aanya Mangalsutra',
    collection: 'Aanya Modern Sacred',
    category: 'Mangalsutra',
    metalLabel: '22KT Gold & Diamond',
    metalFilter: '22KT Gold',
    purity: '22KT (91.6%) & VVS Diamonds',
    price: 94000,
    approxWeight: '8.40 g · 0.28 ct VVS Diamonds',
    hallmark: 'BIS 916 HUID & IGI Certified',
    availability: 'In Stock — Ready for Insured Dispatch',
    occasions: ['Everyday Fine', 'Bridal & Trousseau', 'Milestones & Gifting'],
    shortDescription:
      'A contemporary 22KT gold mangalsutra uniting hand-knotted black onyx beads with a delicate diamond-studded pendant crafted for daily elegance.',
    storyHeading: 'Sacred Symbolism for Every Day',
    storyBody:
      'The Aanya Mangalsutra reimagines traditional marital symbolism in a featherlight, refined silhouette tailored to boardrooms, travel, and intimate evening gatherings without compromising heritage sanctity.',
    craftHeading: 'Fluid Links & Flush Diamond Setting',
    craftBody:
      'Fine hand-assembled 22KT gold links alternate with traditional black beads, suspending a low-profile natural diamond pendant engineered to rest flat against the collarbone without flipping.',
    craftSpecs: [
      { label: 'Metal & Purity', value: '22KT (916) Yellow Gold' },
      { label: 'Diamonds', value: '0.28 ct Natural Round Brilliants (EF / VVS)' },
      { label: 'Chain Length', value: '18 Inches with 16-Inch Jump Loop' },
      { label: 'Clasp', value: 'Precision Lobster Clasp with Svarnam Seal' },
    ],
    stylingBody:
      'Layers effortlessly beneath open-collar linen shirts, tailored blazers, or sheer handloom Chanderi and Maheshwari sarees.',
    careNote:
      'Fasten the clasp before storing to prevent knotting of the fine chain and black beads. Complimentary re-polishing at any salon.',
    deliveryNote:
      'Dispatched within 3–4 business days via insured courier with complete purity and diamond assay documentation.',
    gallery: SVARNAM_ASSETS.products['aanya-mangalsutra'],
    pairings: [
      'noor-solitaire-ring',
      'ruhani-line-bracelet',
      'zaveri-emerald-jhumkas',
      'kaveri-nakshi-haar',
    ],
    featuredOrder: 5,
    releaseOrder: 4,
  },
  {
    slug: 'ruhani-line-bracelet',
    sku: 'SVR-BR-1811',
    name: 'Ruhani Line Bracelet',
    collection: 'Ruhani Contemporary',
    category: 'Bangles & Bracelets',
    metalLabel: '18KT Gold & Diamond',
    metalFilter: '18KT Diamond',
    purity: '18KT (75.0%) & IGI Certified',
    price: 165000,
    approxWeight: '11.20 g · 2.40 ct Natural Diamonds',
    hallmark: 'BIS 750 HUID & IGI Certified',
    availability: 'In Stock — Custom Wrist Sizing Available',
    occasions: ['Everyday Fine', 'Milestones & Gifting', 'Festive & Ceremonial'],
    shortDescription:
      'A fluid 18KT gold tennis bracelet set with a continuous line of matched emerald-cut diamonds and a concealed double-safety box clasp.',
    storyHeading: 'Continuous Brilliance in Motion',
    storyBody:
      'Designed to drape like liquid silk around the wrist, the Ruhani Line Bracelet pairs crisp step-cut natural diamonds with warm 18KT gold articulation for effortless modern luxury.',
    craftHeading: 'Articulated Box Links & Flush Double Clasp',
    craftBody:
      'Individually hinged box links prevent twisting on the wrist, while a flush double-latch security clasp keeps the luminous ribbon completely uninterrupted from every angle.',
    craftSpecs: [
      { label: 'Metal & Purity', value: '18KT (750) Warm Yellow Gold' },
      { label: 'Diamond Weight', value: '2.40 ct Matched Step-Cut Natural Diamonds' },
      { label: 'Clarity & Colour', value: 'VVS–VS Clarity, EF Colour (IGI Certified)' },
      { label: 'Safety Mechanism', value: 'Concealed Box Clasp with Dual Figure-8 Latches' },
    ],
    stylingBody:
      'Wear solo for quiet evening polish or stack alongside the Surya Carved Kada or a slender rose-gold dress watch.',
    careNote:
      'Check safety latches periodically; complimentary ultrasonic cleaning and hinge tension checks are included for life.',
    deliveryNote:
      'Complimentary 100% insured courier delivery across India in 4–6 business days with IGI certificate.',
    gallery: SVARNAM_ASSETS.products['ruhani-line-bracelet'],
    pairings: [
      'noor-solitaire-ring',
      'aanya-mangalsutra',
      'surya-carved-kada-pair',
      'zaveri-emerald-jhumkas',
    ],
    featuredOrder: 6,
    releaseOrder: 3,
  },
  {
    slug: 'virasat-polki-suite',
    sku: 'SVR-BR-2214',
    name: 'Virasat Polki Suite',
    collection: 'Virasat Royal Collection',
    category: 'Traditional & Bridal',
    metalLabel: '22KT Uncut Polki',
    metalFilter: 'Polki & Jadau',
    purity: '22KT (91.6%) & Syndicate Polki',
    price: 415000,
    approxWeight: '58.40 g (Gross) · Syndicate Polki',
    hallmark: 'BIS 916 HUID & Polki Assay Report',
    availability: 'Available for Private Bridal Salon Viewing',
    occasions: ['Bridal & Trousseau', 'Festive & Ceremonial'],
    shortDescription:
      'An heirloom 22KT gold and uncut syndicate polki bridal suite crafted with traditional kundan foil setting and hand-painted reverse meenakari enamelling.',
    storyHeading: 'Royal Atelier Craftsmanship',
    storyBody:
      'The Virasat Polki Suite captures the soft, organic glow of flat-cut syndicate polki diamonds nestled in hand-burnished 22KT gold, drawing upon three centuries of Bikaneri and Jaipuri court jewellers.',
    craftHeading: '24KT Kundan Foil & Reverse Meenakari',
    craftBody:
      'Pure kundan gold foil lines each bezel to amplify the natural radiance of every uncut diamond, while artisans paint miniature crimson and heritage-green floral meenakari on the reverse.',
    craftSpecs: [
      { label: 'Metal & Purity', value: '22KT (916) Gold Frame with 24KT Kundan Foil' },
      { label: 'Stones', value: 'Hand-Selected Syndicate Uncut Polki & Zambian Drops' },
      { label: 'Karigar Hours', value: '220+ Hours across Ghadai, Jadai & Meenakari' },
      { label: 'Suite Includes', value: 'Articulated Choker Necklace & Matching Chandbalis' },
    ],
    stylingBody:
      'Ideal for bridal pheras, reception evenings, and heirloom trousseaus styled in ivory zardozi, heritage emerald, or champagne tissue silk.',
    careNote:
      'Keep strictly dry and avoid contact with moisture or perfume to protect traditional kundan foil and hand-fired enamel. Always store wrapped in acid-free cotton.',
    deliveryNote:
      'White-glove private salon presentation or armoured insured delivery with full stone-weight and net-gold breakdown.',
    gallery: SVARNAM_ASSETS.products['virasat-polki-suite'],
    pairings: [
      'rajwada-rani-haar',
      'kaveri-nakshi-haar',
      'zaveri-emerald-jhumkas',
      'surya-carved-kada-pair',
    ],
    featuredOrder: 7,
    releaseOrder: 2,
  },
  {
    slug: 'rajwada-rani-haar',
    sku: 'SVR-NK-2218',
    name: 'Rajwada Rani Haar',
    collection: 'Rajwada Bridal Collection',
    category: 'Necklaces & Haars',
    metalLabel: '22KT Bridal Jadau',
    metalFilter: 'Polki & Jadau',
    purity: '22KT (91.6%) Heritage Jadau',
    price: 560000,
    approxWeight: '76.50 g (Gross) · Pearl & Jadau',
    hallmark: 'BIS 916 HUID & Jadau Authenticity Deed',
    availability: 'Made-to-Order & Flagship Bridal Vault',
    occasions: ['Bridal & Trousseau'],
    shortDescription:
      'A grand layered 22KT bridal jadau rani haar with cascading Basra-style pearl strands, intricate kundan geometry, and an adjustable silk bridal dori.',
    storyHeading: 'A Ceremonial Centrepiece for the Pheras',
    storyBody:
      'Conceived as the crowning jewel of an heirloom bridal trousseau, the Rajwada Rani Haar layers majestic length with luminous hand-strung pearl strands and symmetrical jadau medallions.',
    craftHeading: 'Multi-Strand Articulation & Couture Drape',
    craftBody:
      'Multi-strand silk-thread articulation ensures the haar drapes evenly over heavily embroidered bridal lehengas and Banarasi brocade without twisting or catching delicate zari.',
    craftSpecs: [
      { label: 'Metal & Purity', value: '22KT (916) Hand-Beaten Jadau Gold' },
      { label: 'Craft Hours', value: '280+ Hours of Master Bridal Atelier Work' },
      { label: 'Pearl Strands', value: 'Five-Row Hand-Matched Freshwater Pearl Strands' },
      { label: 'Reverse Detail', value: 'Hand-Fired Ivory & Forest-Green Meenakari' },
    ],
    stylingBody:
      'Layer below the Virasat Polki Suite choker for a complete royal bridal neckline, or wear alone over deep-velvet wedding couture.',
    careNote:
      'Store extended in its bespoke bridal vault tray. Complimentary pre-wedding styling and strand re-stringing included.',
    deliveryNote:
      'Hand-delivered via insured bridal vault transit or presented during a private family consultation at our flagship salons.',
    gallery: SVARNAM_ASSETS.products['rajwada-rani-haar'],
    pairings: [
      'virasat-polki-suite',
      'surya-carved-kada-pair',
      'kaveri-nakshi-haar',
      'zaveri-emerald-jhumkas',
    ],
    featuredOrder: 8,
    releaseOrder: 1,
  },
];

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((p) => [p.slug, p]),
);

export const SIGNATURE_COLLECTIONS = [
  {
    id: 'virasat',
    title: 'Virasat Royal',
    subtitle: 'Uncut Polki & Heritage Jadau',
    description:
      'Court-inspired 22KT kundan and reverse-meenakari heirlooms shaped by third-generation Jaipur and Bikaner karigars.',
    image: SVARNAM_ASSETS.products['virasat-polki-suite'][0].src,
    filterMetal: 'Polki & Jadau' as MetalFilter,
    featuredSlug: 'virasat-polki-suite',
  },
  {
    id: 'kaveri',
    title: 'Kaveri Nakshi',
    subtitle: '22KT Temple Craftsmanship',
    description:
      'Deep-relief antique gold sculptures celebrating South Indian architectural cadence and warm ceremonial drape.',
    image: SVARNAM_ASSETS.products['kaveri-nakshi-haar'][0].src,
    filterMetal: '22KT Gold' as MetalFilter,
    featuredSlug: 'kaveri-nakshi-haar',
  },
  {
    id: 'noor',
    title: 'Noor Solitaire',
    subtitle: 'GIA Certified Architectural Diamonds',
    description:
      'Step-cut and brilliant natural diamonds set in whisper-fine 18KT yellow gold galleries designed for quiet brilliance.',
    image: SVARNAM_ASSETS.products['noor-solitaire-ring'][0].src,
    filterMetal: '18KT Diamond' as MetalFilter,
    featuredSlug: 'noor-solitaire-ring',
  },
  {
    id: 'ruhani',
    title: 'Ruhani Everyday',
    subtitle: 'Featherlight Modern Luxury',
    description:
      'Fluid tennis bracelets and contemporary sacred mangalsutras engineered for seamless wear from morning light to evening.',
    image: SVARNAM_ASSETS.products['ruhani-line-bracelet'][0].src,
    filterMetal: '18KT Diamond' as MetalFilter,
    featuredSlug: 'ruhani-line-bracelet',
  },
];

export const BRIDAL_REGIONS = [
  {
    title: 'Gujarati & Rajasthani',
    detail: 'Uncut syndicate polki suites, layered jadau rani haars, and chased solar bridal kadas.',
    slug: 'virasat-polki-suite',
  },
  {
    title: 'South Indian Muhurtham',
    detail: 'Deep-relief 22KT temple nakshi haars, pearl-bordered kasu malas, and traditional jhumkas.',
    slug: 'kaveri-nakshi-haar',
  },
  {
    title: 'Maharashtrian & Heritage',
    detail: 'Hand-knotted sacred mangalsutras, fine filigree bangles, and heirloom 22KT bridal classics.',
    slug: 'aanya-mangalsutra',
  },
  {
    title: 'Contemporary Reception',
    detail: 'Architectural GIA solitaires, step-cut diamond line bracelets, and understated emerald accents.',
    slug: 'noor-solitaire-ring',
  },
];

export const SVARNAM_ASSURANCES = [
  {
    number: '01',
    title: '100% BIS HUID Hallmarked Gold',
    description:
      'Every 22KT and 18KT creation carries an official 6-digit BIS HUID code independently verifiable for exact fineness.',
  },
  {
    number: '02',
    title: 'Transparent Weight & Making Breakup',
    description:
      'Clear itemized billing separating net gold weight, gemstone weight, daily gold rate, making charges, and 3% GST.',
  },
  {
    number: '03',
    title: 'Certified Natural Diamonds & Polki',
    description:
      'Independent GIA or IGI laboratory dossiers accompany every diamond creation alongside ethical conflict-free sourcing.',
  },
  {
    number: '04',
    title: '100% Old-Gold Exchange Value',
    description:
      'Zero deduction on purity-tested gold weight evaluated transparently before you via non-destructive XRF karatmeter.',
  },
  {
    number: '05',
    title: 'Lifetime Salon Care & Inspection',
    description:
      'Complimentary ultrasonic cleaning, prong security inspection, and dori or clasp maintenance across all Svarnam salons.',
  },
  {
    number: '06',
    title: 'Insured Armoured Transit Delivery',
    description:
      'Tamper-evident packaging with 100% door-to-door transit insurance and verified signature handover nationwide.',
  },
];

export const JOURNAL_STORIES = [
  {
    category: 'Craft Heritage',
    readTime: '4 Min Read',
    title: 'Inside the Karigar Atelier: 200 Hours Behind a Single Polki Suite',
    excerpt:
      'From hand-beaten kundan foil to miniature reverse meenakari, discover the four distinct guilds that bring Virasat to life.',
    targetRoute: '/about',
  },
  {
    category: 'Purity Guide',
    readTime: '3 Min Read',
    title: 'Understanding 24K, 22K & 18K Gold Purity Before Your Trousseau',
    excerpt:
      'How alloy strength, hallmark codes, and regional market benchmarks shape both everyday wearability and heirloom value.',
    targetRoute: '/gold-rate-today',
  },
  {
    category: 'Bridal Styling',
    readTime: '5 Min Read',
    title: 'The Art of Layering a Temple Haar with a Contemporary Solitaire',
    excerpt:
      'Curating a balanced multi-generational wedding trousseau that transitions effortlessly from pheras to intimate dinners.',
    targetRoute: '/product/rajwada-rani-haar',
  },
];

export const FLAGSHIP_SALONS = [
  {
    city: 'Mumbai — Kala Ghoda Flagship',
    address: '14 Heritage Chambers, Rampart Row, Kala Ghoda, Mumbai 400001',
    hours: 'Mon – Sun · 11:00 AM – 8:00 PM',
    phone: '+91 22 4890 2200',
  },
  {
    city: 'Ahmedabad — C.G. Road Atelier',
    address: 'Svarnam House, Navrangpura, C.G. Road, Ahmedabad 380009',
    hours: 'Mon – Sun · 10:30 AM – 8:00 PM',
    phone: '+91 79 4012 9160',
  },
  {
    city: 'New Delhi — Mehrauli Bridal Salon',
    address: 'One Style Heritage Courtyard, Mehrauli, New Delhi 110030',
    hours: 'Tue – Sun · 11:00 AM – 7:30 PM',
    phone: '+91 11 4560 7500',
  },
  {
    city: 'Bengaluru — Lavelle Road Salon',
    address: '28 Lavelle Road, Shanthala Nagar, Bengaluru 560001',
    hours: 'Mon – Sun · 11:00 AM – 8:00 PM',
    phone: '+91 80 4122 9160',
  },
];
