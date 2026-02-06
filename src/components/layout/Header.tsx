'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { FloatingBalloons } from '@/components/decorations/FloatingBalloons';
import { HeroCollage } from '@/components/layout/HeroCollage';
import { GalleryImage } from '@/lib/types';
import { heroContainerVariants, heroItemVariants, reducedMotionVariants } from '@/lib/animations';

interface HeaderProps {
  images?: GalleryImage[];
}

export function Header({ images }: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ['start start', 'end start'],
  });

  // Parallax: collage moves at 30% of scroll speed, slight scale zoom
  const collageY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const collageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const containerVariants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : heroContainerVariants;
  const itemVariants = prefersReducedMotion ? reducedMotionVariants : heroItemVariants;

  return (
    <header
      ref={headerRef}
      className="relative text-white min-h-[400px] flex flex-col justify-center overflow-hidden"
      style={{
        background: `linear-gradient(to right, var(--theme-gradient-from), var(--theme-gradient-via), var(--theme-gradient-to))`,
      }}
    >
      {/* Photo collage background with parallax */}
      {images && images.length > 0 && (
        <motion.div
          className="absolute inset-0"
          style={
            prefersReducedMotion
              ? undefined
              : { y: collageY, scale: collageScale }
          }
        >
          <HeroCollage images={images} />
        </motion.div>
      )}

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60 z-[1]" />

      <FloatingBalloons />

      <motion.div
        className="container mx-auto px-4 relative z-10 py-16"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold text-center mb-4 font-title drop-shadow-lg"
          variants={itemVariants}
        >
          Mrs Loretta Iyabode Folorunsho&apos;s 60th Birthday! 🎉
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl text-center opacity-90 font-body drop-shadow-lg"
          variants={itemVariants}
        >
          A celebration of 60 wonderful years
        </motion.p>
      </motion.div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 w-full z-[2]">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-16"
          fill="white"
        >
          <path d="M0,0 C150,100 350,0 600,50 C850,100 1050,0 1200,50 L1200,120 L0,120 Z" />
        </svg>
      </div>
    </header>
  );
}
