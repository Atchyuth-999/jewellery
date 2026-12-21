export type JewelleryCategory =
  | 'Necklaces'
  | 'Rings'
  | 'Earrings'
  | 'Bangles & Bracelets'
  | 'Chains'
  | 'Bridal Sets';

export type MetalType = '22K Yellow Gold' | '18K Yellow Gold' | '18K Rose Gold' | '950 Platinum';

export type PurityGrade = '22K (916)' | '18K (750)' | '950 Platinum';

export type DiamondType = 'Natural VVS-EF' | 'Certified Solitaire' | 'Uncut Polki' | 'None';

export type OccasionType = 'Bridal' | 'Festive' | 'Everyday' | 'Evening';

export type CollectionName =
  | 'Rivaah Heritage'
  | 'Nakshatra Lumina'
  | 'Mandira Temple Gold'
  | 'Atelier Solitaire';

export type AvailabilityStatus = 'In Stock' | 'Made to Order';

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: JewelleryCategory;
  subCategory: string;
  collection: CollectionName;
  priceInr: number;
  metal: MetalType;
  purity: PurityGrade;
  diamondType: DiamondType;
  occasion: OccasionType;
  availability: AvailabilityStatus;
  weightGrams: number;
  diamondCarat?: string;
  diamondClarity?: string;
  certificate?: string;
  availableSizes: string[];
  customizableFinishes: string[];
  images: string[];
  badge?: 'Best Seller' | 'New Arrival' | 'Bridal Heirloom' | 'Limited Edition';
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
  isGoldCollection?: boolean;
  isDiamondCollection?: boolean;
  isBridalCollection?: boolean;
  description: string;
  craftsmanshipNote: string;
  reviews: ProductReview[];
}

export interface CategoryTile {
  id: string;
  title: string;
  slug: string;
  filterCategory: JewelleryCategory;
  image: string;
  caption: string;
}

export interface CollectionHighlight {
  id: string;
  name: CollectionName;
  tagline: string;
  description: string;
  route: string;
  image: string;
}

export interface StoreLocation {
  id: string;
  name: string;
  city: string;
  region: string;
  addressLabel: string;
  mapQuery: string;
  coordinates: { lat: number; lng: number };
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  hours: string;
  services: string[];
  isFlagship?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedSize: string;
  selectedFinish: string;
  engraving?: string;
}

export interface AddressRecord {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface OrderRecord {
  id: string;
  date: string;
  status: 'Reserved for Boutique Pickup' | 'Order Request Recorded' | 'Confirmed';
  items: Array<{
    productId: string;
    name: string;
    image: string;
    priceInr: number;
    quantity: number;
    selectedSize: string;
    selectedFinish: string;
  }>;
  subtotalInr: number;
  gstInr: number;
  discountInr: number;
  totalInr: number;
  paymentMethod: string;
  shippingCity: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  isSignedIn: boolean;
}
