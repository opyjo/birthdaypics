import { GalleryImage } from './types';
import manifestData from '@/data/manifest.json';

export function getGalleryImages(): GalleryImage[] {
  return manifestData as GalleryImage[];
}
