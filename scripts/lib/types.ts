export interface ImageVariant {
  webp: string;
  jpeg: string;
}

export interface GalleryImage {
  id: string;
  originalName: string;
  thumbnails: ImageVariant;
  medium: ImageVariant;
  full: ImageVariant;
  blurDataURL: string;
  dominantColor: string;
  aspectRatio: number;
}

export interface ProcessingResult {
  id: string;
  originalName: string;
  thumbnails: ImageVariant;
  medium: ImageVariant;
  full: ImageVariant;
  blurDataURL: string;
  dominantColor: string;
  aspectRatio: number;
}

export type ImageFormat = 'heic' | 'dng' | 'jpg' | 'mov';
