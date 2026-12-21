import { CategoryTile, CollectionHighlight } from '../types/jewellery';
import { VERIFIED_IMAGES } from './products';

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: 'cat-necklaces',
    title: 'Necklaces',
    slug: 'necklaces',
    filterCategory: 'Necklaces',
    image: VERIFIED_IMAGES.goldNecklaceMannequin,
    caption: 'Heirloom collars & layered chokers',
  },
  {
    id: 'cat-rings',
    title: 'Rings',
    slug: 'rings',
    filterCategory: 'Rings',
    image: VERIFIED_IMAGES.weddingRingsBox,
    caption: 'Certified solitaires & architectural bands',
  },
  {
    id: 'cat-earrings',
    title: 'Earrings',
    slug: 'earrings',
    filterCategory: 'Earrings',
    image: VERIFIED_IMAGES.goldHoopWoman,
    caption: 'Sculpted jhumkas & diamond drops',
  },
  {
    id: 'cat-bangles',
    title: 'Bangles & Bracelets',
    slug: 'bangles',
    filterCategory: 'Bangles & Bracelets',
    image: VERIFIED_IMAGES.diamondEmeraldBangles,
    caption: '22K nakshi kadas & diamond bracelets',
  },
  {
    id: 'cat-bridal',
    title: 'Bridal Sets',
    slug: 'bridal',
    filterCategory: 'Bridal Sets',
    image: VERIFIED_IMAGES.mehendiJhumka,
    caption: 'Ceremonial rani haars & temple ensembles',
  },
  {
    id: 'cat-chains',
    title: 'Gold Chains',
    slug: 'chains',
    filterCategory: 'Chains',
    image: VERIFIED_IMAGES.goldAccessoriesFlatlay,
    caption: 'Hand-woven 22K everyday silhouettes',
  },
];

export const FEATURED_COLLECTIONS: CollectionHighlight[] = [
  {
    id: 'col-rivaah',
    name: 'Rivaah Heritage',
    tagline: 'Bridal Adornments Crafted for Generations',
    description:
      'Regal 22K gold harams, meenakari kadas, and uncut polki bridal sets celebrating regional Indian wedding artistry.',
    route: '/bridal',
    image: VERIFIED_IMAGES.kundanSetEarrings,
  },
  {
    id: 'col-nakshatra',
    name: 'Nakshatra Lumina',
    tagline: 'Natural VVS-EF Diamonds in Sculpted 18K Gold',
    description:
      'Fluid diamond collars, drop earrings, and articulated bracelets independently certified by IGI for pure optical fire.',
    route: '/diamond-jewellery',
    image: VERIFIED_IMAGES.emeraldDiamondNecklace,
  },
  {
    id: 'col-mandira',
    name: 'Mandira Temple Gold',
    tagline: 'BIS 916 Hallmarked Artisanal 22K Gold',
    description:
      'Hand-chased nakshi chokers, sculpted kadas, and woven chains inspired by centuries-old temple architecture.',
    route: '/gold-jewellery',
    image: VERIFIED_IMAGES.goldBanglesDisplay,
  },
];

export const TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Aishwarya Deshpande',
    role: 'Bridal Patron',
    location: 'Mumbai',
    quote:
      'Every piece from my Rivaah trousseau arrived with transparent karigar weight breakdowns and BIS HUID certification. Walking into the Suvarna salon felt like visiting a private gallery.',
    piece: 'Maharani Heritage Bridal Haram Set',
  },
  {
    id: 'test-2',
    name: 'Siddharth & Rhea Nair',
    role: 'Solitaire Patrons',
    location: 'Bengaluru',
    quote:
      'The Atelier Solitaire team walked us through GIA proportions under a loupe without any rush. Knowing we have lifetime buyback and care gives us complete peace of mind.',
    piece: 'Solis Cathedral Solitaire Ring',
  },
  {
    id: 'test-3',
    name: 'Dr. Nandini Rao',
    role: 'Collector',
    location: 'Hyderabad',
    quote:
      'Suvarna’s 22K nakshi work stands apart—smooth inner finishing, remarkable poise on silk sarees, and genuinely warm after-sales polishing at their Kukatpally flagship.',
    piece: 'Devika Nakshi Temple Choker',
  },
];

export const GALLERY_LOOKBOOK = [
  {
    id: 'gal-1',
    title: 'Ceremonial Bridal Trousseau',
    collection: 'Rivaah Heritage',
    image: VERIFIED_IMAGES.coupleHandsRings2,
    link: '/bridal',
  },
  {
    id: 'gal-2',
    title: 'Sacred Ring Exchange',
    collection: 'Atelier Solitaire',
    image: VERIFIED_IMAGES.groomPuttingRing,
    link: '/product/solis-emerald-cut-solitaire-ring',
  },
  {
    id: 'gal-3',
    title: 'Evening VVS Diamond Suite',
    collection: 'Nakshatra Lumina',
    image: VERIFIED_IMAGES.womanDiamondNecklace,
    link: '/product/celeste-vvs-diamond-collar-suite',
  },
  {
    id: 'gal-4',
    title: 'Inside the Hyderabad Atelier',
    collection: 'Craftsmanship',
    image: VERIFIED_IMAGES.jewelerPolishingWorkshop,
    link: '/about',
  },
];

export const FAQ_CATEGORIES = [
  {
    category: 'Gold Purity & Certification',
    items: [
      {
        q: 'Are all Suvarna Atelier gold pieces BIS Hallmarked?',
        a: 'Yes. Every 22K (916) and 18K (750) gold creation carries the official BIS Hallmark along with a unique 6-character alphanumeric HUID laser code, verifiable via the BIS Care registry.',
      },
      {
        q: 'How is gold price and making charge calculated?',
        a: 'Each product page transparently lists the exact net gold weight in grams, gemstone carat weight, and final inclusive pricing. Every boutique invoice separates metal value, making charges, and 3% GST clearly.',
      },
    ],
  },
  {
    category: 'Diamond Certification & Ethical Sourcing',
    items: [
      {
        q: 'Which laboratories certify your natural diamonds?',
        a: 'All Suvarna Atelier solitaire diamonds are certified by GIA or IGI, and studded diamond suites carry an IGI jewellery dossier detailing carat weight, color (E-F), clarity (VVS-VS), and proportions.',
      },
      {
        q: 'Are your diamonds ethically sourced?',
        a: 'Every diamond in our collections is 100% natural, conflict-free, and sourced strictly from Kimberley Process compliant partners.',
      },
    ],
  },
  {
    category: 'Insured Shipping, Returns & Lifetime Exchange',
    items: [
      {
        q: 'How is high-value jewellery shipped across India?',
        a: 'All orders ship complimentary via armored and 100% transit-insured logistics (Sequel / BVC) in tamper-evident packaging. Delivery requires OTP and government photo ID verification.',
      },
      {
        q: 'What is your return and lifetime exchange policy?',
        a: 'Ready-to-ship pieces are eligible for a 15-day return or exchange in unworn condition with original certificates and tags. We also offer 100% gold-rate lifetime exchange and transparent buyback across all Suvarna boutiques.',
      },
    ],
  },
  {
    category: 'Jewellery Care & Custom Orders',
    items: [
      {
        q: 'Do you offer complimentary cleaning and prong inspection?',
        a: 'Yes. Patrons receive complimentary ultrasonic cleaning, rhodium touch-ups, and stone-setting checks annually at any Suvarna Atelier boutique.',
      },
      {
        q: 'Can bridal sets or ring sizes be customized?',
        a: 'Yes. Ring sizes, chain lengths, gold tone (yellow, rose, or antique), and bridal necklace lengths can be tailored to order within 10–18 business days.',
      },
    ],
  },
];
