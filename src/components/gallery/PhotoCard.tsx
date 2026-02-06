'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Download } from 'lucide-react';
import { GalleryImage } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { cardRevealVariants, reducedMotionVariants } from '@/lib/animations';

interface PhotoCardProps {
  image: GalleryImage;
  onClick: () => void;
  index: number;
}

export function PhotoCard({ image, onClick, index }: PhotoCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // IntersectionObserver for lazy image loading (separate from animation)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '50px' }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleDownload = useCallback(async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const response = await fetch(image.full.jpeg);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = image.originalName || `photo-${image.id}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      window.open(image.full.jpeg, '_blank');
    }
  }, [image]);

  const variants = prefersReducedMotion ? reducedMotionVariants : cardRevealVariants;

  return (
    <motion.div
      ref={cardRef}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={variants}
      transition={prefersReducedMotion ? undefined : { delay: (index % 4) * 0.1 }}
    >
      <Card
        className="group relative overflow-hidden cursor-pointer border-0 shadow-md hover:shadow-xl transition-shadow duration-300"
        onClick={onClick}
      >
        <div
          className="relative w-full"
          style={{
            paddingBottom: `${(1 / image.aspectRatio) * 100}%`,
            backgroundColor: image.dominantColor,
          }}
        >
          {/* Blur placeholder */}
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              backgroundImage: `url(${image.blurDataURL})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: isLoaded ? 0 : 1,
            }}
          />

          {/* Actual image */}
          {isVisible && (
            <picture>
              <source srcSet={image.thumbnails.webp} type="image/webp" />
              <img
                src={image.thumbnails.jpeg}
                alt={`Photo ${image.id}`}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-300 ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                } group-hover:scale-105`}
                onLoad={() => setIsLoaded(true)}
                loading="lazy"
              />
            </picture>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />

          {/* Download button */}
          <button
            onClick={handleDownload}
            className="absolute bottom-2 right-2 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/70 z-10"
            aria-label="Download photo"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </Card>
    </motion.div>
  );
}
