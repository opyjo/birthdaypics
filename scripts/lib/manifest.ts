import fs from 'fs';
import path from 'path';
import { GalleryImage } from './types';

export async function writeManifest(images: GalleryImage[], outputPath: string): Promise<void> {
  const manifestDir = path.dirname(outputPath);

  if (!fs.existsSync(manifestDir)) {
    fs.mkdirSync(manifestDir, { recursive: true });
  }

  const manifestContent = JSON.stringify(images, null, 2);
  fs.writeFileSync(outputPath, manifestContent, 'utf-8');

  console.log(`✅ Manifest written to ${outputPath}`);
  console.log(`   Total images: ${images.length}`);
}
