import 'dotenv/config';
import path from 'path';
import fs from 'fs';
import os from 'os';
import pLimit from 'p-limit';
import { listPhotos, downloadPhoto, downloadPhotoToBuffer, uploadPhoto, getS3Url } from './lib/s3';
import { convertToJpegBuffer, getImageFormat, cleanup } from './lib/convert';
import { resizeImage } from './lib/resize';
import { writeManifest } from './lib/manifest';
import { GalleryImage, ImageFormat } from './lib/types';

const CONCURRENCY = 3;
const TEMP_DIR = path.join(os.tmpdir(), 'birthday-photos');
const MANIFEST_PATH = path.join(process.cwd(), 'src', 'data', 'manifest.json');

// Ensure temp directory exists
if (!fs.existsSync(TEMP_DIR)) {
  fs.mkdirSync(TEMP_DIR, { recursive: true });
}

function loadExistingManifest(): GalleryImage[] {
  if (fs.existsSync(MANIFEST_PATH)) {
    try {
      const data = fs.readFileSync(MANIFEST_PATH, 'utf-8');
      return JSON.parse(data) as GalleryImage[];
    } catch {
      return [];
    }
  }
  return [];
}

async function processImage(
  key: string,
  name: string,
  index: number,
  total: number
): Promise<GalleryImage | null> {
  const format = getImageFormat(name);

  if (!format || format === 'mov') {
    console.log(`⏭️  [${index}/${total}] Skipping ${name} (unsupported format)`);
    return null;
  }

  console.log(`🔄 [${index}/${total}] Processing ${name} (${format.toUpperCase()})...`);

  try {
    // Generate unique ID
    const id = path.parse(name).name.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();

    // Step 1: Download and convert to JPEG buffer
    let jpegBuffer: Buffer;

    if (format === 'dng') {
      // Download DNG to temp file (too large for buffer)
      const tempPath = path.join(TEMP_DIR, name);
      await downloadPhoto(key, tempPath);
      jpegBuffer = await convertToJpegBuffer(tempPath, format);
      fs.unlinkSync(tempPath); // Clean up temp file
    } else {
      // Download HEIC/JPG to buffer
      const buffer = await downloadPhotoToBuffer(key);
      jpegBuffer = await convertToJpegBuffer(buffer, format);
    }

    // Step 2: Resize and generate variants
    const resized = await resizeImage(jpegBuffer);

    // Step 3: Upload all variants to S3
    const thumbnailWebpUrl = await uploadPhoto(
      resized.thumbnails.webp,
      `processed/thumbnails/${id}.webp`,
      'image/webp'
    );
    const thumbnailJpegUrl = await uploadPhoto(
      resized.thumbnails.jpeg,
      `processed/thumbnails/${id}.jpg`,
      'image/jpeg'
    );

    const mediumWebpUrl = await uploadPhoto(
      resized.medium.webp,
      `processed/medium/${id}.webp`,
      'image/webp'
    );
    const mediumJpegUrl = await uploadPhoto(
      resized.medium.jpeg,
      `processed/medium/${id}.jpg`,
      'image/jpeg'
    );

    const fullWebpUrl = await uploadPhoto(
      resized.full.webp,
      `processed/full/${id}.webp`,
      'image/webp'
    );
    const fullJpegUrl = await uploadPhoto(
      resized.full.jpeg,
      `processed/full/${id}.jpg`,
      'image/jpeg'
    );

    console.log(`✅ [${index}/${total}] Completed ${name}`);

    return {
      id,
      originalName: name,
      thumbnails: {
        webp: thumbnailWebpUrl,
        jpeg: thumbnailJpegUrl,
      },
      medium: {
        webp: mediumWebpUrl,
        jpeg: mediumJpegUrl,
      },
      full: {
        webp: fullWebpUrl,
        jpeg: fullJpegUrl,
      },
      blurDataURL: resized.blurDataURL,
      dominantColor: resized.dominantColor,
      aspectRatio: resized.aspectRatio,
    };
  } catch (error) {
    console.error(`❌ [${index}/${total}] Failed to process ${name}:`, error);
    return null;
  }
}

async function main() {
  console.log('🚀 Starting photo preprocessing...\n');

  // Step 1: Load existing manifest to find already-processed images
  const existingImages = loadExistingManifest();
  const alreadyProcessed = new Set(existingImages.map((img) => img.originalName));
  console.log(`📦 Found ${existingImages.length} already-processed images in manifest`);

  // Step 2: List all photos from S3
  console.log('📋 Listing photos from S3...');
  const allPhotos = await listPhotos();
  console.log(`   Found ${allPhotos.length} photos in bucket`);

  // Step 3: Filter to only new (unprocessed) photos
  const newPhotos = allPhotos.filter((p) => !alreadyProcessed.has(p.name));
  console.log(`🆕 ${newPhotos.length} new photos to process\n`);

  if (newPhotos.length === 0) {
    console.log('✅ Everything is up to date! No new photos to process.');
    await cleanup();
    return;
  }

  // Step 4: Process only new photos with concurrency limit
  const limit = pLimit(CONCURRENCY);
  const results = await Promise.all(
    newPhotos.map((photo, index) =>
      limit(() => processImage(photo.key, photo.name, index + 1, newPhotos.length))
    )
  );

  // Filter out null results (skipped or failed images)
  const newlyProcessed = results.filter((img): img is GalleryImage => img !== null);

  // Step 5: Merge with existing manifest and write
  const allImages = [...existingImages, ...newlyProcessed];

  console.log('\n📝 Writing manifest...');
  await writeManifest(allImages, MANIFEST_PATH);

  // Cleanup
  await cleanup();

  // Clean up temp directory
  if (fs.existsSync(TEMP_DIR)) {
    fs.rmSync(TEMP_DIR, { recursive: true, force: true });
  }

  console.log('\n🎉 Preprocessing complete!');
  console.log(`   Previously processed: ${existingImages.length}`);
  console.log(`   Newly processed: ${newlyProcessed.length}`);
  console.log(`   Total in manifest: ${allImages.length}`);
}

main().catch((error) => {
  console.error('Fatal error:', error);
  cleanup().finally(() => process.exit(1));
});
