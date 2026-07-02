/**
 * Customer testimonials
 */

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  text: string;
  product?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sylwia P.',
    rating: 5,
    text: 'EBlindstore transformed my living room with beautiful custom curtains. The team was professional, punctual, and paid attention to every detail. Highly recommended!',
    product: 'Custom Curtains',
  },
  {
    id: 2,
    name: 'Ahmet Tunahan SANLI',
    rating: 5,
    text: 'Mesut has a perfect character. Best effort and perfect job!! Every thing went ferfectly. I highly recommend him for your window treatment needs.',
    product: 'Custom Curtains',
  },

  {
    id: 3,
    name: 'Adkham Abdurakhmanov',
    rating: 5,
    text: 'They understood our concept perfectly and delivered window treatments that match the style and ambiance of our space. Professional, efficient, and great quality work. We’re very satisfied with the final result.',
    product: 'Cellular Shades',
  },

];
