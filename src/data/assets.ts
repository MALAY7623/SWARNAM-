// Verified local high-resolution photography assets for Svarnam Fine Jewellery.
const BASE_URL =
  (typeof import.meta !== 'undefined' &&
    (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
  '/';
const assetUrl = (relativePath: string) =>
  `${BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`}${relativePath.replace(/^\/+/, '')}`;

const IMG = {
  heroPolki: assetUrl('src/assets/images/hero_polki_editorial_1796331104292.jpg'),
  kaveriHaar: assetUrl('src/assets/images/kaveri_nakshi_haar_1796331106651.jpg'),
  zaveriJhumkas: assetUrl('src/assets/images/zaveri_emerald_jhumkas_1796331108366.jpg'),
  noorRing: assetUrl('src/assets/images/noor_solitaire_ring_1796331109898.jpg'),
  suryaKada: assetUrl('src/assets/images/surya_carved_kada_pair_1796331108917.jpg'),
  aanyaMangalsutra: assetUrl('src/assets/images/aanya_mangalsutra_1796331114208.jpg'),
  ruhaniBracelet: assetUrl('src/assets/images/ruhani_line_bracelet_1796331367402.jpg'),
  virasatSuite: assetUrl('src/assets/images/virasat_polki_suite_1796331370688.jpg'),
  rajwadaHaar: assetUrl('src/assets/images/rajwada_rani_haar_1796331368755.jpg'),
  karigarAtelier: assetUrl('src/assets/images/karigar_atelier_craft_1796331369644.jpg'),
  bridalPortrait: assetUrl('src/assets/images/bridal_salon_portrait_1796331369469.jpg'),
  flagshipSalon: assetUrl('src/assets/images/flagship_salon_interior_1796331379394.jpg'),
  brandStillLife: assetUrl('src/assets/images/brand_intro_still_life_1796331506253.jpg'),
  macroMeenakari: assetUrl('src/assets/images/macro_reverse_meenakari_1796331505941.jpg'),
  macroKundan: assetUrl('src/assets/images/macro_kundan_filigree_1796331506421.jpg'),
  svarnamWoman: assetUrl('src/assets/images/svarnam_woman_editorial_1796331509265.jpg'),
} as const;

export interface GalleryAngleAsset {
  readonly index: number;
  readonly label: string;
  readonly alt: string;
  readonly src: string;
  readonly cropClass?: string;
}

function buildSixAngles(
  name: string,
  primary: string,
  macro: string,
  reverse: string,
  editorial: string,
  reverseLabel: string = 'Reverse & Clasp Detail',
): readonly GalleryAngleAsset[] {
  return [
    {
      index: 1,
      label: 'Straight-On Studio',
      alt: `${name} — Straight-On Studio View`,
      src: primary,
    },
    {
      index: 2,
      label: 'Three-Quarter Study',
      alt: `${name} — Three-Quarter Studio Detail`,
      src: primary,
      cropClass: 'scale-[1.22] object-[50%_62%]',
    },
    {
      index: 3,
      label: 'Close-Up Silhouette',
      alt: `${name} — Close-Up Relief Silhouette`,
      src: primary,
      cropClass: 'scale-[1.38] object-[50%_38%]',
    },
    {
      index: 4,
      label: 'Extreme Macro',
      alt: `${name} — Extreme Macro Craftsmanship`,
      src: macro,
    },
    {
      index: 5,
      label: reverseLabel,
      alt: `${name} — ${reverseLabel}`,
      src: reverse,
    },
    {
      index: 6,
      label: 'Editorial Styling',
      alt: `${name} — Editorial Model Styling`,
      src: editorial,
    },
  ] as const;
}

export const SVARNAM_ASSETS = {
  homepage: {
    megaMenuCampaign: IMG.heroPolki,
    heroMain: IMG.heroPolki,
    brandIntro: IMG.brandStillLife,
    catNecklaces: IMG.kaveriHaar,
    catEarrings: IMG.zaveriJhumkas,
    catRings: IMG.noorRing,
    catBangles: IMG.suryaKada,
    karigarAtelier: IMG.karigarAtelier,
    bridalPortrait: IMG.bridalPortrait,
    flagshipSalon: IMG.flagshipSalon,
  },
  about: {
    hero: IMG.heroPolki,
    atelier: IMG.brandStillLife,
    solitaireDetail: IMG.noorRing,
    philosophyHeritage: IMG.rajwadaHaar,
    philosophyCraft: IMG.karigarAtelier,
    philosophyIndividuality: IMG.ruhaniBracelet,
    expWeddings: IMG.bridalPortrait,
    expFamily: IMG.suryaKada,
    expMilestones: IMG.noorRing,
    expFestive: IMG.zaveriJhumkas,
    expEveryday: IMG.aanyaMangalsutra,
    svarnamWoman: IMG.svarnamWoman,
    macroFiligree: IMG.macroKundan,
    macroPolki: IMG.virasatSuite,
    macroDiamond: IMG.noorRing,
    macroMeenakari: IMG.macroMeenakari,
  },
  products: {
    'kaveri-nakshi-haar': buildSixAngles(
      'Kaveri Nakshi Haar',
      IMG.kaveriHaar,
      IMG.macroKundan,
      IMG.macroMeenakari,
      IMG.bridalPortrait,
      'Reverse & Dori Detail',
    ),
    'zaveri-emerald-jhumkas': buildSixAngles(
      'Zaveri Emerald Jhumkas',
      IMG.zaveriJhumkas,
      IMG.macroKundan,
      IMG.brandStillLife,
      IMG.heroPolki,
      'Granulation & Pair Study',
    ),
    'noor-solitaire-ring': buildSixAngles(
      'Noor Solitaire Ring',
      IMG.noorRing,
      IMG.noorRing,
      IMG.ruhaniBracelet,
      IMG.svarnamWoman,
      'Gallery & Stacking Study',
    ),
    'surya-carved-kada-pair': buildSixAngles(
      'Surya Carved Kada Pair',
      IMG.suryaKada,
      IMG.macroKundan,
      IMG.brandStillLife,
      IMG.bridalPortrait,
      'Relief & Pair Finish',
    ),
    'aanya-mangalsutra': buildSixAngles(
      'Aanya Mangalsutra',
      IMG.aanyaMangalsutra,
      IMG.aanyaMangalsutra,
      IMG.brandStillLife,
      IMG.svarnamWoman,
      'Clasp & Hallmark Seal',
    ),
    'ruhani-line-bracelet': buildSixAngles(
      'Ruhani Line Bracelet',
      IMG.ruhaniBracelet,
      IMG.ruhaniBracelet,
      IMG.noorRing,
      IMG.svarnamWoman,
      'Box Clasp & Diamond Pairing',
    ),
    'virasat-polki-suite': buildSixAngles(
      'Virasat Polki Suite',
      IMG.virasatSuite,
      IMG.macroKundan,
      IMG.macroMeenakari,
      IMG.heroPolki,
      'Reverse Meenakari',
    ),
    'rajwada-rani-haar': buildSixAngles(
      'Rajwada Rani Haar',
      IMG.rajwadaHaar,
      IMG.macroKundan,
      IMG.macroMeenakari,
      IMG.bridalPortrait,
      'Reverse Meenakari & Dori',
    ),
  },
} as const;
