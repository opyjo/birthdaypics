import {
  S3Client,
  ListObjectsV2Command,
  GetObjectCommand,
  PutObjectCommand,
} from '@aws-sdk/client-s3';
import fs from 'fs';
import path from 'path';
import { Readable } from 'stream';

const s3Client = new S3Client({ region: process.env.AWS_REGION || 'us-east-1' });
const BUCKET = 'birthday-photos-mummy-ibk';

export async function listPhotos(): Promise<Array<{ key: string; name: string }>> {
  const command = new ListObjectsV2Command({
    Bucket: BUCKET,
    Prefix: 'birthdaypics/',
  });

  const response = await s3Client.send(command);
  const photos = (response.Contents || [])
    .filter((obj) => {
      const key = obj.Key || '';
      const ext = path.extname(key).toLowerCase();
      return ['.heic', '.dng', '.jpg', '.jpeg'].includes(ext);
    })
    .map((obj) => ({
      key: obj.Key!,
      name: path.basename(obj.Key!),
    }));

  return photos;
}

export async function downloadPhoto(key: string, localPath: string): Promise<void> {
  const command = new GetObjectCommand({
    Bucket: BUCKET,
    Key: key,
  });

  const response = await s3Client.send(command);
  const stream = response.Body as Readable;

  await new Promise((resolve, reject) => {
    const writeStream = fs.createWriteStream(localPath);
    stream.pipe(writeStream);
    writeStream.on('finish', resolve);
    writeStream.on('error', reject);
  });
}

export async function downloadPhotoToBuffer(key: string): Promise<Buffer> {
  const command = new GetObjectCommand({
    Bucket: BUCKET,
    Key: key,
  });

  const response = await s3Client.send(command);
  const stream = response.Body as Readable;

  const chunks: Buffer[] = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.from(chunk));
  }

  return Buffer.concat(chunks);
}

export async function uploadPhoto(
  buffer: Buffer,
  key: string,
  contentType: string
): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: BUCKET,
    Key: key,
    Body: buffer,
    ContentType: contentType,
  });

  await s3Client.send(command);
  return `https://${BUCKET}.s3.amazonaws.com/${key}`;
}

export function getS3Url(key: string): string {
  return `https://${BUCKET}.s3.amazonaws.com/${key}`;
}
