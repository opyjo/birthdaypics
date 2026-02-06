import heicConvert from 'heic-convert';
import { ExifTool } from 'exiftool-vendored';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { ImageFormat } from './types';

const exiftool = new ExifTool();

export async function convertToJpegBuffer(
  input: Buffer | string,
  format: ImageFormat
): Promise<Buffer> {
  try {
    switch (format) {
      case 'heic': {
        // HEIC conversion
        if (Buffer.isBuffer(input)) {
          const output = await heicConvert({
            buffer: input,
            format: 'JPEG',
            quality: 0.95,
          });
          return Buffer.from(output);
        }
        throw new Error('HEIC conversion requires Buffer input');
      }

      case 'dng': {
        // DNG: Extract embedded JPEG preview using exiftool
        if (typeof input === 'string') {
          // Input is a file path
          const metadata = await exiftool.read(input);

          // Try to extract preview image
          const previewImagePath = input + '.preview.jpg';

          try {
            await exiftool.extractPreview(input, previewImagePath);
            const previewBuffer = fs.readFileSync(previewImagePath);
            fs.unlinkSync(previewImagePath); // Clean up
            return previewBuffer;
          } catch (error) {
            // If preview extraction fails, try to extract thumbnail
            const thumbnailImagePath = input + '.thumbnail.jpg';
            try {
              await exiftool.extractThumbnail(input, thumbnailImagePath);
              const thumbnailBuffer = fs.readFileSync(thumbnailImagePath);
              fs.unlinkSync(thumbnailImagePath); // Clean up

              // Upscale thumbnail if it's too small
              const image = sharp(thumbnailBuffer);
              const metadata = await image.metadata();

              if (metadata.width && metadata.width < 800) {
                return await image
                  .resize(1600, null, { withoutEnlargement: false })
                  .jpeg({ quality: 90 })
                  .toBuffer();
              }

              return thumbnailBuffer;
            } catch (thumbError) {
              throw new Error(`Failed to extract preview or thumbnail from DNG: ${error}`);
            }
          }
        }
        throw new Error('DNG conversion requires file path input');
      }

      case 'jpg': {
        // JPG: Already in correct format, just ensure it's a buffer
        if (Buffer.isBuffer(input)) {
          return input;
        } else if (typeof input === 'string') {
          return fs.readFileSync(input);
        }
        throw new Error('Invalid input for JPG');
      }

      default:
        throw new Error(`Unsupported format: ${format}`);
    }
  } catch (error) {
    throw new Error(`Conversion failed for ${format}: ${error}`);
  }
}

export function getImageFormat(filename: string): ImageFormat | null {
  const ext = path.extname(filename).toLowerCase();

  switch (ext) {
    case '.heic':
      return 'heic';
    case '.dng':
      return 'dng';
    case '.jpg':
    case '.jpeg':
      return 'jpg';
    case '.mov':
      return 'mov';
    default:
      return null;
  }
}

export async function cleanup() {
  await exiftool.end();
}
