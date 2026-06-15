/**
 * Gallery images data
 * Ready for Cloudinary integration
 */

export interface GalleryItem {
  id: string;
  title: string;
  category: 'blinds' | 'shades' | 'curtains' | 'drapery' | 'motorization';
  imageUrl: string;
  cloudinaryPublicId?: string;
  alt: string;
}

export const galleryItems: GalleryItem[] = [
  // Blinds
  {
    id: 'blinds-1',
    title: 'Modern Metal Blinds - Living Room',
    category: 'blinds',
    imageUrl:
      'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/blinds-1',
    alt: 'Modern metal blinds in living room',
  },
  {
    id: 'blinds-2',
    title: 'Wood Blinds - Modern Home',
    category: 'blinds',
    imageUrl:
      'https://images.unsplash.com/photo-1574877326337-f3019603906d?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/blinds-2',
    alt: 'Wood blinds in modern home',
  },
  {
    id: 'blinds-3',
    title: 'Classic Blinds - Office Space',
    category: 'blinds',
    imageUrl:
      'https://images.unsplash.com/photo-1580018603344-7b6da9a3cb14?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/blinds-3',
    alt: 'Classic blinds in office space',
  },

  // Shades
  {
    id: 'shades-1',
    title: 'Cellular Shades - Bedroom',
    category: 'shades',
    imageUrl:
      'https://images.unsplash.com/photo-1559006482-6f79ea6fb7b7?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/shades-1',
    alt: 'Cellular shades in bedroom',
  },
  {
    id: 'shades-2',
    title: 'Roman Shades - Elegant Living',
    category: 'shades',
    imageUrl:
      'https://images.unsplash.com/photo-1597808212624-b81b9d80b8b7?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/shades-2',
    alt: 'Roman shades in elegant living room',
  },
  {
    id: 'shades-3',
    title: 'Roller Shades - Modern Kitchen',
    category: 'shades',
    imageUrl:
      'https://images.unsplash.com/photo-1584620455776-bfd403669305?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/shades-3',
    alt: 'Roller shades in modern kitchen',
  },

  // Curtains
  {
    id: 'curtains-1',
    title: 'Sheer Curtains - Bright Space',
    category: 'curtains',
    imageUrl:
      'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/curtains-1',
    alt: 'Sheer curtains in bright space',
  },
  {
    id: 'curtains-2',
    title: 'Blackout Curtains - Master Bedroom',
    category: 'curtains',
    imageUrl:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/curtains-2',
    alt: 'Blackout curtains in master bedroom',
  },
  {
    id: 'curtains-3',
    title: 'Linen Curtains - Dining Area',
    category: 'curtains',
    imageUrl:
      'https://images.unsplash.com/photo-1574877326337-f3019603906d?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/curtains-3',
    alt: 'Linen curtains in dining area',
  },

  // Drapery
  {
    id: 'drapery-1',
    title: 'Custom Drapery - Luxury Home',
    category: 'drapery',
    imageUrl:
      'https://images.unsplash.com/photo-1559006482-6f79ea6fb7b7?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/drapery-1',
    alt: 'Custom drapery in luxury home',
  },
  {
    id: 'drapery-2',
    title: 'Velvet Drapery - Elegant Living Room',
    category: 'drapery',
    imageUrl:
      'https://images.unsplash.com/photo-1584620455776-bfd403669305?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/drapery-2',
    alt: 'Velvet drapery in elegant living room',
  },
  {
    id: 'drapery-3',
    title: 'Designer Hardware - Premium Installation',
    category: 'drapery',
    imageUrl:
      'https://images.unsplash.com/photo-1597808212624-b81b9d80b8b7?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/drapery-3',
    alt: 'Designer drapery hardware',
  },

  // Motorization
  {
    id: 'motorization-1',
    title: 'Smart Motorized Blinds - Modern Home',
    category: 'motorization',
    imageUrl:
      'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/motorization-1',
    alt: 'Smart motorized blinds',
  },
  {
    id: 'motorization-2',
    title: 'Motorized Shades - Smart Living',
    category: 'motorization',
    imageUrl:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/motorization-2',
    alt: 'Motorized shades in smart home',
  },
  {
    id: 'motorization-3',
    title: 'Automated Window Control - Tech Integration',
    category: 'motorization',
    imageUrl:
      'https://images.unsplash.com/photo-1574877326337-f3019603906d?w=500&h=400&fit=crop',
    cloudinaryPublicId: 'eblindstore/motorization-3',
    alt: 'Automated window control system',
  },
];

export function getGalleryByCategory(
  category: 'blinds' | 'shades' | 'curtains' | 'drapery' | 'motorization'
): GalleryItem[] {
  return galleryItems.filter((item) => item.category === category);
}

export function getFeaturedGallery(limit: number = 6): GalleryItem[] {
  return galleryItems.slice(0, limit);
}
