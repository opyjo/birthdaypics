'use client';

import { useState } from 'react';
import { GalleryImage } from '@/lib/types';
import { MasonryGrid } from './MasonryGrid';
import { PhotoLightbox } from './PhotoLightbox';
import { SlideshowButton } from './SlideshowButton';

interface GallerySectionProps {
  images: GalleryImage[];
}

export function GallerySection({ images }: GallerySectionProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [slideshowActive, setSlideshowActive] = useState(false);
  const [slideshowDelay, setSlideshowDelay] = useState(3000);

  const handleImageClick = (index: number) => {
    setPhotoIndex(index);
    setSlideshowActive(false);
    setLightboxOpen(true);
  };

  const handleSlideshowStart = () => {
    setPhotoIndex(0);
    setSlideshowActive(true);
    setLightboxOpen(true);
  };

  const handleLightboxClose = () => {
    setLightboxOpen(false);
    setSlideshowActive(false);
  };

  return (
    <>
      <SlideshowButton
        delay={slideshowDelay}
        onDelayChange={setSlideshowDelay}
        onStart={handleSlideshowStart}
      />
      <MasonryGrid images={images} onImageClick={handleImageClick} />
      <PhotoLightbox
        images={images}
        index={photoIndex}
        open={lightboxOpen}
        onClose={handleLightboxClose}
        slideshowAutoplay={slideshowActive}
        slideshowDelay={slideshowDelay}
      />
    </>
  );
}
