/**
 * Cloudinary integration utilities
 * Configure with CLOUDINARY_CLOUD_NAME environment variable
 */

const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME || 'demo';

/**
 * Build Cloudinary image URL
 */
export function buildCloudinaryUrl(
  publicId: string,
  options: {
    width?: number;
    height?: number;
    crop?: string;
    quality?: string;
    format?: string;
  } = {}
): string {
  const {
    width,
    height,
    crop = 'fill',
    quality = 'auto',
    format = 'auto',
  } = options;

  const baseUrl = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload`;

  const transforms = [];
  if (width) transforms.push(`w_${width}`);
  if (height) transforms.push(`h_${height}`);
  if (crop) transforms.push(`c_${crop}`);
  transforms.push(`q_${quality}`);
  transforms.push(`f_${format}`);

  const transformString = transforms.join(',');
  return `${baseUrl}/${transformString}/${publicId}`;
}

/**
 * Get Cloudinary signed URL for secure uploads
 */
export function getCloudinarySignature(): {
  timestamp: string;
  signature: string;
} {
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!apiSecret) {
    throw new Error('CLOUDINARY_API_SECRET not configured');
  }

  const timestamp = Math.floor(Date.now() / 1000).toString();
  // In production, implement proper signature generation
  const signature = 'placeholder';

  return { timestamp, signature };
}

/**
 * Placeholder gallery image with Cloudinary support
 */
export interface CloudinaryImage {
  publicId: string;
  url: string;
  width: number;
  height: number;
  alt: string;
}

export function getPlaceholderImage(
  category: 'blinds' | 'shades' | 'curtains' | 'drapery' | 'motorization',
  index: number = 1
): CloudinaryImage {
  // Return placeholder with structure ready for Cloudinary
  const placeholders = {
    blinds: 'eblindstore/placeholder-blinds',
    shades: 'eblindstore/placeholder-shades',
    curtains: 'eblindstore/placeholder-curtains',
    drapery: 'eblindstore/placeholder-drapery',
    motorization: 'eblindstore/placeholder-motorization',
  };

  const publicId = `${placeholders[category]}-${index}`;

  return {
    publicId,
    url: buildCloudinaryUrl(publicId, { width: 400, height: 300 }),
    width: 400,
    height: 300,
    alt: `${category} sample ${index}`,
  };
}
