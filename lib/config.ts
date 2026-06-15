/**
 * Central configuration for EBlind Store Chicago
 * All business details, branding, and site settings
 */

export const siteConfig = {
  // Brand Information
  businessName: 'EBlind Store Chicago',
  brandName: 'EBlind Store',
  tagline: 'Premium Window Treatments for Chicago Homes',

  // Contact Information
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || '+1 312 998 9594',
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'info@eblindstore.com',
  address: 'Chicago / Franklin Park area',

  // SEO
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://eblindstore.com',
  title: 'Custom Blinds, Shades & Curtains in Chicago | EBlind Store',
  description:
    'Book a free in-home consultation for custom blinds, shades, curtains, drapery, and motorized window treatments in Chicago and nearby suburbs.',
  keywords: [
    'custom blinds Chicago',
    'window shades Chicago',
    'curtains Chicago',
    'drapery Chicago',
    'motorized blinds Chicago',
    'window treatments Chicago',
  ],

  // Service Area
  serviceArea: 'Chicago and surrounding suburbs',
  serviceAreas: [
    'Chicago',
    'Lincoln Park',
    'Lakeview',
    'West Loop',
    'River North',
    'Logan Square',
    'Franklin Park',
    'Oak Brook',
    'Naperville',
    'Evanston',
    'Schaumburg',
  ],

  // CTA Copy
  primaryCTA: 'Book Free Consultation',
  secondaryCTA: 'Call Now',

  // Social Links
  social: {
    facebook: '#',
    instagram: '#',
    twitter: '#',
    linkedin: '#',
  },

  // Product Categories
  products: {
    blinds: {
      name: 'Blinds',
      description: 'Classic, durable, and easy to control light and privacy.',
      href: '/blinds',
    },
    shades: {
      name: 'Shades',
      description: 'Sleek and stylish shades for soft light and modern living.',
      href: '/shades',
    },
    curtains: {
      name: 'Curtains',
      description: 'Add warmth, texture, and elegance to any space.',
      href: '/curtains',
    },
    drapery: {
      name: 'Drapery',
      description: 'Custom drapery for a luxurious, timeless finishing touch.',
      href: '/drapery',
    },
    motorization: {
      name: 'Motorization',
      description: 'Smart motorized window treatments for modern homes.',
      href: '/motorization',
    },
  },
};

export const colors = {
  primary: '#082A55', // Navy
  dark: '#041B38', // Dark Navy
  accent: '#C99A3E', // Gold
  background: '#F7F2EA', // Warm Beige
  border: '#E6E1D8', // Soft Border
  text: '#0F172A', // Text Dark
  muted: '#64748B', // Muted Text
  white: '#FFFFFF',
};

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Blinds', href: '/blinds' },
  { label: 'Shades', href: '/shades' },
  { label: 'Curtains', href: '/curtains' },
  { label: 'Drapery', href: '/drapery' },
  { label: 'Motorization', href: '/motorization' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];
