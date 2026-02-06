import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { GallerySection } from '@/components/gallery/GallerySection';
import { ConfettiEffect } from '@/components/decorations/ConfettiEffect';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { AnimatedSection } from '@/components/layout/AnimatedSection';
import { getGalleryImages } from '@/lib/manifest';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const images = getGalleryImages();

  return (
    <div className="min-h-screen" style={{ background: `linear-gradient(to bottom, white, var(--theme-bg-tint))` }}>
      <ConfettiEffect />
      <Header images={images} />

      <main className="container mx-auto px-4 py-12">
        {images.length > 0 ? (
          <>
            <AnimatedSection className="text-center mb-12">
              <Badge variant="secondary" className="text-lg px-6 py-2">
                {images.length} Memories
              </Badge>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                A collection of beautiful moments captured over the years. Click any photo to view it
                in full size, and swipe to navigate through the gallery.
              </p>
            </AnimatedSection>

            <GallerySection images={images} />
          </>
        ) : (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold text-gray-700 mb-4">Gallery Coming Soon!</h2>
            <p className="text-gray-600 max-w-md mx-auto">
              The photos are being processed. Please run the preprocessing script to generate the
              gallery.
            </p>
            <div className="mt-8 p-4 bg-gray-100 rounded-lg inline-block text-left">
              <code className="text-sm">npx tsx scripts/preprocess.ts</code>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <ScrollToTop />
      <ThemeToggle />
    </div>
  );
}
