'use client';

import dynamic from 'next/dynamic';
import Counter from 'yet-another-react-lightbox/plugins/counter';
import Download from 'yet-another-react-lightbox/plugins/download';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Slideshow from 'yet-another-react-lightbox/plugins/slideshow';
import { GalleryImage } from '@/lib/types';
import 'yet-another-react-lightbox/styles.css';

const Lightbox = dynamic(() => import('yet-another-react-lightbox'), { ssr: false });

interface PhotoLightboxProps {
  images: GalleryImage[];
  index: number;
  open: boolean;
  onClose: () => void;
  slideshowAutoplay?: boolean;
  slideshowDelay?: number;
}

export function PhotoLightbox({
  images,
  index,
  open,
  onClose,
  slideshowAutoplay = false,
  slideshowDelay = 5000,
}: PhotoLightboxProps) {
  const slides = images.map((image) => ({
    src: image.full.webp,
    alt: `Photo ${image.id}`,
    download: {
      url: image.full.jpeg,
      filename: image.originalName || `photo-${image.id}.jpg`,
    },
  }));

  return (
    <Lightbox
      open={open}
      close={onClose}
      slides={slides}
      index={index}
      plugins={[Counter, Download, Zoom, Slideshow]}
      counter={{ container: { style: { top: 'unset', bottom: 0 } } }}
      zoom={{
        maxZoomPixelRatio: 3,
        scrollToZoom: true,
      }}
      slideshow={{
        autoplay: slideshowAutoplay,
        delay: slideshowDelay,
      }}
    />
  );
}
