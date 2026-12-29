import type { ImageRef } from '@app-types/models';
import photo from '@assets/photo.svg';

export const DEFAULT_PHOTO = 'default:photo';

const JPEG_QUALITY = 0.88;
const TRANSPARENT_TYPES = ['image/png', 'image/webp', 'image/svg+xml'];

// Bundled images are stored in the document by name, so saved CVs and JSON exports keep working when a build changes
// the asset's hashed URL.
const DEFAULT_IMAGES: Partial<Record<string, string>> = { [DEFAULT_PHOTO]: photo };

export function resolveImage(image: ImageRef): string | null {
  if (!image) return null;

  return DEFAULT_IMAGES[image] ?? image;
}

// Shrinks an upload so it stays small inside cv.json. Types that can be transparent (logos) become PNG, the rest JPEG.
export async function imageFileToDataUrl(file: File, maxSizePx: number): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSizePx / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  if (!context) throw new Error('This browser cannot convert images');

  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  return TRANSPARENT_TYPES.includes(file.type)
    ? canvas.toDataURL('image/png')
    : canvas.toDataURL('image/jpeg', JPEG_QUALITY);
}
