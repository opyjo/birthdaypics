import sharp from 'sharp';
import { ImageVariant } from './types';

export interface ResizeResult {
  thumbnails: { webp: Buffer; jpeg: Buffer };
  medium: { webp: Buffer; jpeg: Buffer };
  full: { webp: Buffer; jpeg: Buffer };
  blurDataURL: string;
  dominantColor: string;
  aspectRatio: number;
}

export async function resizeImage(jpegBuffer: Buffer): Promise<ResizeResult> {
  const image = sharp(jpegBuffer);
  const metadata = await image.metadata();

  const width = metadata.width || 1600;
  const height = metadata.height || 1200;
  const aspectRatio = width / height;

  // Create thumbnail (400px)
  const thumbnailWebp = await sharp(jpegBuffer)
    .resize(400, null, { withoutEnlargement: true })
    .webp({ quality: 85 })
    .toBuffer();

  const thumbnailJpeg = await sharp(jpegBuffer)
    .resize(400, null, { withoutEnlargement: true })
    .jpeg({ quality: 85 })
    .toBuffer();

  // Create medium (800px)
  const mediumWebp = await sharp(jpegBuffer)
    .resize(800, null, { withoutEnlargement: true })
    .webp({ quality: 90 })
    .toBuffer();

  const mediumJpeg = await sharp(jpegBuffer)
    .resize(800, null, { withoutEnlargement: true })
    .jpeg({ quality: 90 })
    .toBuffer();

  // Create full (1600px)
  const fullWebp = await sharp(jpegBuffer)
    .resize(1600, null, { withoutEnlargement: true })
    .webp({ quality: 95 })
    .toBuffer();

  const fullJpeg = await sharp(jpegBuffer)
    .resize(1600, null, { withoutEnlargement: true })
    .jpeg({ quality: 95 })
    .toBuffer();

  // Create blur placeholder (20px)
  const blurBuffer = await sharp(jpegBuffer)
    .resize(20, null, { withoutEnlargement: true })
    .webp({ quality: 50 })
    .blur(2)
    .toBuffer();

  const blurDataURL = `data:image/webp;base64,${blurBuffer.toString('base64')}`;

  // Extract dominant color
  const stats = await sharp(jpegBuffer).stats();
  const { r, g, b } = stats.dominant;
  const dominantColor = `#${[r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('').toUpperCase()}`;

  return {
    thumbnails: { webp: thumbnailWebp, jpeg: thumbnailJpeg },
    medium: { webp: mediumWebp, jpeg: mediumJpeg },
    full: { webp: fullWebp, jpeg: fullJpeg },
    blurDataURL,
    dominantColor,
    aspectRatio,
  };
}
