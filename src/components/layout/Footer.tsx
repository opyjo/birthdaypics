import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-100 py-8 mt-16">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 text-gray-600">
          <span>Made with</span>
          <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />
          <span>for Mrs Loretta Iyabode Folorunsho</span>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          {new Date().getFullYear()} • A 60th birthday celebration
        </p>
      </div>
    </footer>
  );
}
