/**
 * Customer testimonials
 */

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  product?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Michael R.',
    location: 'Lincoln Park',
    rating: 5,
    text: 'EBlind Store transformed my living room with beautiful custom curtains. The team was professional, punctual, and paid attention to every detail. Highly recommended!',
    product: 'Custom Curtains',
  },
  {
    id: 2,
    name: 'Sarah T.',
    location: 'Lakeview',
    rating: 5,
    text: 'I was impressed with the free consultation and the expert design advice. They helped me choose the perfect cellular shades that look amazing and actually help with energy costs.',
    product: 'Cellular Shades',
  },
  {
    id: 3,
    name: 'James P.',
    location: 'West Loop',
    rating: 5,
    text: 'Outstanding service from start to finish. The motorized blinds we installed are fantastic, and the installation was seamless. Great company to work with!',
    product: 'Motorized Blinds',
  },
];
