export interface NavDropdownItem {
  label: string;
  to: string;
  description?: string;
}

export interface NavItem {
  label: string;
  to: string;
  dropdown?: NavDropdownItem[];
}

export const MAIN_NAVIGATION: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Collections',
    to: '/shop',
    dropdown: [
      { label: 'Shop All Jewellery', to: '/shop', description: 'Complete curated fine jewellery archive' },
      { label: 'Rivaah Heritage', to: '/bridal', description: 'Regal bridal harams & polki sets' },
      { label: 'Nakshatra Lumina', to: '/diamond-jewellery', description: 'Natural IGI-certified diamond suites' },
      { label: 'Mandira Temple Gold', to: '/gold-jewellery', description: '22K sculpted nakshi gold artistry' },
      { label: 'Atelier Solitaire', to: '/shop?collection=Atelier+Solitaire', description: 'GIA-graded engagement solitaires' },
    ],
  },
  {
    label: 'Gold Jewellery',
    to: '/gold-jewellery',
    dropdown: [
      { label: 'All 22K Gold Jewellery', to: '/gold-jewellery' },
      { label: 'Gold Necklaces', to: '/gold-jewellery?sub=Necklaces' },
      { label: 'Gold Bangles & Kadas', to: '/gold-jewellery?sub=Bangles' },
      { label: 'Gold Chains', to: '/gold-jewellery?sub=Chains' },
      { label: 'Gold Jhumkas & Earrings', to: '/gold-jewellery?sub=Earrings' },
    ],
  },
  {
    label: 'Diamond Jewellery',
    to: '/diamond-jewellery',
    dropdown: [
      { label: 'All Diamond Jewellery', to: '/diamond-jewellery' },
      { label: 'Solitaire Rings', to: '/diamond-jewellery?sub=Rings' },
      { label: 'Diamond Necklaces', to: '/diamond-jewellery?sub=Necklaces' },
      { label: 'Diamond Earrings', to: '/diamond-jewellery?sub=Earrings' },
      { label: 'Diamond Bracelets', to: '/diamond-jewellery?sub=Bracelets' },
    ],
  },
  {
    label: 'Bridal',
    to: '/bridal',
    dropdown: [
      { label: 'Bridal Collection', to: '/bridal' },
      { label: 'Bridal Sets & Haars', to: '/bridal#bridal-sets' },
      { label: 'Temple Gold Jewellery', to: '/bridal#temple-gold' },
      { label: 'Wedding Bangles', to: '/bridal#wedding-bangles' },
      { label: 'Engagement Solitaires', to: '/bridal#engagement-rings' },
    ],
  },
  { label: 'Earrings', to: '/shop?category=Earrings' },
  { label: 'Rings', to: '/shop?category=Rings' },
  { label: 'Necklaces', to: '/shop?category=Necklaces' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];
