# Happy Birthday Mummy Ibk! 🎉

A beautiful static photo gallery website to celebrate Mummy Ibk's birthday, featuring 196 photos from S3 with optimized image processing and a responsive, animated design.

## Features

- 🎨 Beautiful celebratory design with balloons, confetti, and gradient colors
- 🖼️ Masonry grid layout (responsive: 1-4 columns based on screen size)
- 🔍 Lightbox with swipe gestures, zoom, and counter
- ⚡ Optimized image loading with blur-up placeholders
- 📱 Mobile-first responsive design
- 🎭 Smooth animations and transitions
- 🎯 Static export for easy deployment

## Tech Stack

- **Framework:** Next.js 15 with static export
- **Styling:** Tailwind CSS v4, shadcn/ui components
- **Gallery:** react-masonry-css, yet-another-react-lightbox
- **Animations:** Framer Motion (motion), canvas-confetti
- **Fonts:** Fredoka (body), Dancing Script (title)
- **Image Processing:** Sharp, heic-convert, exiftool-vendored
- **Cloud:** AWS S3 for image storage

## Project Structure

```
birthday/
├── scripts/                    # Image preprocessing scripts
│   ├── preprocess.ts           # Main preprocessing script
│   └── lib/                    # Helper libraries
│       ├── s3.ts               # S3 operations
│       ├── convert.ts          # HEIC/DNG/JPG conversion
│       ├── resize.ts           # Image resizing & metadata
│       ├── manifest.ts         # Manifest generation
│       └── types.ts            # Shared types
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx          # Root layout with fonts
│   │   ├── page.tsx            # Main gallery page
│   │   └── globals.css         # Global styles & animations
│   ├── components/
│   │   ├── gallery/            # Gallery components
│   │   │   ├── GallerySection.tsx
│   │   │   ├── MasonryGrid.tsx
│   │   │   ├── PhotoCard.tsx
│   │   │   └── PhotoLightbox.tsx
│   │   ├── decorations/        # Decorative components
│   │   │   ├── ConfettiEffect.tsx
│   │   │   └── FloatingBalloons.tsx
│   │   ├── layout/             # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ScrollToTop.tsx
│   │   └── ui/                 # shadcn/ui components
│   ├── lib/                    # Utilities
│   │   ├── types.ts
│   │   ├── constants.ts
│   │   ├── manifest.ts
│   │   └── utils.ts
│   └── data/
│       └── manifest.json       # Generated image manifest
└── out/                        # Static build output
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up AWS Credentials

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your AWS credentials:

```
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here
```

### 3. Run Preprocessing Script

This is a **one-time operation** that processes all 196 photos from S3:

```bash
npx tsx scripts/preprocess.ts
```

**What it does:**
- Downloads photos from `s3://birthday-photos-mummy-ibk/birthdaypics/`
- Converts HEIC (115 files) and DNG (78 files) to JPEG
- Generates 6 variants per image (thumbnail/medium/full × WebP/JPEG)
- Creates blur placeholders and extracts dominant colors
- Uploads processed images to `s3://birthday-photos-mummy-ibk/processed/`
- Generates `src/data/manifest.json` with image metadata

**Expected duration:** 30-60 minutes (depending on network speed)

### 4. Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the gallery.

### 5. Build for Production

Build the static site:

```bash
npm run build
```

This creates an `out/` directory with static HTML/CSS/JS files.

### 6. Preview Production Build

```bash
npx serve out
```

## Deployment Options

### Option A: AWS S3 + CloudFront

```bash
# Deploy to S3
aws s3 sync out/ s3://birthday-photos-mummy-ibk/site/ --delete

# (Optional) Configure S3 bucket for static website hosting
# (Optional) Add CloudFront distribution for HTTPS
```

### Option B: Vercel (Recommended for simplicity)

```bash
npm install -g vercel
vercel --prod
```

### Option C: Netlify

Drag and drop the `out/` folder to [Netlify Drop](https://app.netlify.com/drop).

## Image Processing Pipeline

Each original image goes through this pipeline:

```
Original (HEIC/DNG/JPG)
  ↓ Convert to JPEG
  ↓ Resize to 3 sizes
  ├─→ Thumbnail (400px) → WebP + JPEG
  ├─→ Medium (800px) → WebP + JPEG
  └─→ Full (1600px) → WebP + JPEG
  ↓ Generate metadata
  ├─→ Blur placeholder (20px base64)
  ├─→ Dominant color (hex)
  └─→ Aspect ratio
```

**Total outputs per image:** 6 files + metadata
**Total files processed:** 195 images × 6 = 1,170 files

## Design System

### Colors
- Pink: `#FF6B9D`
- Purple: `#C44DFF`
- Gold: `#FFD93D`
- Teal: `#4ECDC4`
- Coral: `#FF6B6B`

### Typography
- **Body:** Fredoka (playful rounded sans-serif)
- **Title:** Dancing Script (elegant cursive)

### Responsive Breakpoints
- Mobile: 640px (1 column)
- Tablet: 768px (2 columns)
- Desktop: 1024px (3 columns)
- Wide: 1280px (4 columns)

## Performance Features

- ✅ Lazy loading with Intersection Observer
- ✅ Progressive image loading (blur-up technique)
- ✅ WebP with JPEG fallback
- ✅ Aspect ratio placeholders (no layout shift)
- ✅ Responsive images
- ✅ Static pre-rendering
- ✅ Optimized bundle size with dynamic imports

## Browser Support

- ✅ Modern browsers (Chrome, Firefox, Safari, Edge)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)
- ✅ Touch gestures for lightbox on mobile
- ✅ Respects `prefers-reduced-motion` for animations

## Troubleshooting

### Build fails with TypeScript errors

Make sure `scripts/` is excluded in `tsconfig.json`:

```json
{
  "exclude": ["node_modules", "scripts"]
}
```

### Images not loading

1. Check that `src/data/manifest.json` exists and has entries
2. Verify S3 bucket permissions (objects must be publicly readable)
3. Check S3 URLs in manifest.json are accessible

### Preprocessing fails

1. Verify AWS credentials in `.env`
2. Check S3 bucket name and prefix in `scripts/lib/s3.ts`
3. Ensure you have enough disk space (~10GB for temp files)
4. Check network connection for large DNG files (~65MB each)

## License

Personal project for birthday celebration.

---

Made with ❤️ for Mummy Ibk
