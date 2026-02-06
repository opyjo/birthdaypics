'use client';

import { GalleryImage } from '@/lib/types';

interface HeroCollageProps {
  images: GalleryImage[];
}

// Grid area assignments for a 4-col × 3-row mosaic
// Some images span 2 cells for visual interest
const gridAreas = [
  'col-span-1 row-span-1',
  'col-span-1 row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-2 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
];

export function HeroCollage({ images }: HeroCollageProps) {
  // Deterministic selection to avoid hydration mismatch
  const collageImages = images.slice(0, 9);

  if (collageImages.length === 0) return null;

  return (
    <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4 grid-rows-3 gap-1 opacity-40">
      {collageImages.map((image, i) => (
        <div
          key={image.id}
          className={`relative overflow-hidden ${gridAreas[i] ?? ''}`}
        >
          {/* Blur placeholder background */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${image.blurDataURL})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <picture>
            <source srcSet={image.thumbnails.webp} type="image/webp" />
            <img
              src={image.thumbnails.jpeg}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
            />
          </picture>
        </div>
      ))}
    </div>
  );
}
