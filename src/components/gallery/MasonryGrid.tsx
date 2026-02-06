'use client';

import Masonry from 'react-masonry-css';
import { GalleryImage } from '@/lib/types';
import { PhotoCard } from './PhotoCard';
import { MASONRY_BREAKPOINTS } from '@/lib/constants';

interface MasonryGridProps {
  images: GalleryImage[];
  onImageClick: (index: number) => void;
}

export function MasonryGrid({ images, onImageClick }: MasonryGridProps) {
  return (
    <Masonry
      breakpointCols={MASONRY_BREAKPOINTS}
      className="flex -ml-4 w-auto"
      columnClassName="pl-4 bg-clip-padding"
    >
      {images.map((image, index) => (
        <div key={image.id} className="mb-4">
          <PhotoCard image={image} onClick={() => onImageClick(index)} index={index} />
        </div>
      ))}
    </Masonry>
  );
}
