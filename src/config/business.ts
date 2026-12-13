export interface ProductCategory {
  id: string;
  name: string;
  eyebrow: string;
  description: string;
  availabilityNote: string;
  imageSrc: string;
  imageAlt: string;
}

/**
 * CONFIGURABLE CONTACT DETAILS
 * Update PHONE_NUMBER and WHATSAPP_NUMBER below to change the live contact
 * details across the entire website. Leave empty ('') to automatically display
 * "Contact us for enquiries" without exposing placeholder numbers.
 */
export const PHONE_NUMBER = '08035691608';
export const WHATSAPP_NUMBER = '08035691608';

/**
 * CONFIGURABLE GOOGLE MAPS EMBED URL
 * Paste a Google Maps Embed iframe `src` URL when ready to display an embedded map.
 */
export const GOOGLE_MAPS_EMBED_URL = '';

function normalizeDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

function toInternationalNigerianDigits(raw: string): string {
  const digits = normalizeDigits(raw);
  if (!digits) return '';
  if (digits.startsWith('0') && digits.length === 11) {
    return `234${digits.slice(1)}`;
  }
  return digits;
}

export const hasPhoneNumber = normalizeDigits(PHONE_NUMBER).length > 0;
export const hasWhatsAppNumber = normalizeDigits(WHATSAPP_NUMBER).length > 0;

export const BUSINESS_CONFIG = {
  name: 'NNEDAL Global Resources',
  shortMark: 'NNEDAL',
  tagline: 'Quality Foodstuff. Reliable Supply.',
  address: 'Shop 135–136, Daleko Market, Mushin, Lagos',
  fullAddress: 'Shop 135–136, Daleko Market, Mushin, Lagos, Nigeria',
  phoneDisplay: hasPhoneNumber ? PHONE_NUMBER.trim() : 'Contact us for enquiries',
  whatsappDisplay: hasWhatsAppNumber
    ? WHATSAPP_NUMBER.trim()
    : 'Contact us for enquiries',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shop+135-136+Daleko+Market+Mushin+Lagos+Nigeria',
  googleMapsEmbedUrl: GOOGLE_MAPS_EMBED_URL.trim(),
} as const;

export function buildPhoneHref(): string {
  if (!hasPhoneNumber) {
    return '#contact';
  }
  const intlDigits = toInternationalNigerianDigits(PHONE_NUMBER);
  return `tel:+${intlDigits}`;
}

export function buildWhatsAppUrl(customMessage?: string): string {
  if (!hasWhatsAppNumber) {
    return '#contact';
  }
  const intlDigits = toInternationalNigerianDigits(WHATSAPP_NUMBER);
  const defaultMsg =
    'Hello NNEDAL Global Resources, I would like to enquire about foodstuff availability and pricing.';
  const text = encodeURIComponent(customMessage ?? defaultMsg);
  return `https://wa.me/${intlDigits}?text=${text}`;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'About Us', href: '#about' },
  { label: 'Wholesale & Delivery', href: '#wholesale' },
  { label: 'Contact Us', href: '#contact' },
] as const;

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'rice',
    name: 'Rice',
    eyebrow: 'Staple Grains',
    description:
      'Rice available for household cooking, food vendors, catering, and wholesale enquiries.',
    availabilityNote: 'Wholesale & Retail',
    imageSrc: '/src/assets/images/product_rice_1795955212867.jpg',
    imageAlt: 'White long-grain rice in an open jute sack with a wooden scoop',
  },
  {
    id: 'palm-oil',
    name: 'Palm Oil',
    eyebrow: 'Cooking Oils',
    description:
      'Red palm oil available for everyday cooking, food businesses, and bulk trade enquiries.',
    availabilityNote: 'Wholesale & Retail',
    imageSrc: '/src/assets/images/product_palm_oil_clean_1795957421758.jpg',
    imageAlt: 'Unlabelled clear glass bottle of red palm oil beside palm fruit kernels',
  },
  {
    id: 'groundnut-oil',
    name: 'Groundnut Oil',
    eyebrow: 'Cooking Oils',
    description:
      'Groundnut oil available for household kitchens, restaurants, and wholesale buyers.',
    availabilityNote: 'Wholesale & Retail',
    imageSrc: '/src/assets/images/product_groundnut_oil_clean_1795957422422.jpg',
    imageAlt: 'Unlabelled clear glass bottle of golden groundnut oil beside a bowl of peanuts',
  },
  {
    id: 'other-essentials',
    name: 'Other Foodstuff Essentials',
    eyebrow: 'Pantry Staples',
    description:
      'Everyday Nigerian pantry staples and foodstuff items available for retail and bulk enquiries.',
    availabilityNote: 'Enquire for Stock',
    imageSrc: '/src/assets/images/product_foodstuff_essentials_1795955214328.jpg',
    imageAlt: 'Assorted Nigerian pantry foodstuff items arranged in earthenware bowls and woven baskets',
  },
];

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_nnedal_foodstuff_1795955213018.jpg',
  alt: 'Sack of white rice, decanters of red palm oil and golden groundnut oil, and bowls of pantry staples on stone',
};

export const WHOLESALE_IMAGE = {
  src: '/src/assets/images/wholesale_supply_warehouse_1795955216241.jpg',
  alt: 'Foodstuff storeroom with stacked grain sacks on pallets and sealed cooking oil containers',
};
