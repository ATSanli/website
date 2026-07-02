/**
 * Customer testimonials
 */

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  location?: string;
  text: string;
  product?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Rachel Zuniga',
    rating: 5,
    text: 'I had a great experience. Mesut was extremely helpful and knowledgeable. The installation was quick and professional! Will be using them more in the future.',
    product: 'Motorization',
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
