import { promises as fs } from 'fs';
import { join } from 'path';
import { randomUUID } from 'crypto';

export interface ImageStorage {
  save(buffer: Buffer, ext: string): Promise<{ url: string; path: string }>;
  remove(url: string): Promise<void>;
}

export class LocalImageStorage implements ImageStorage {
  private uploadDir: string;

  constructor(uploadDir = join(process.cwd(), 'public', 'uploads')) {
    this.uploadDir = uploadDir;
  }

  async save(buffer: Buffer, ext: string): Promise<{ url: string; path: string }> {
    await fs.mkdir(this.uploadDir, { recursive: true });
    if (!/^(jpg|png|webp)$/.test(ext)) throw new Error('Invalid image extension');

    const filename = `${randomUUID()}.${ext}`;
    const filePath = join(this.uploadDir, filename);

    await fs.writeFile(filePath, buffer);

    return {
      url: `/uploads/${filename}`,
      path: filePath,
    };
  }

  async remove(url: string): Promise<void> {
    // Only allow removing files from /uploads/
    if (!/^\/uploads\/[a-f0-9-]{36}\.(jpg|png|webp)$/.test(url)) {
      throw new Error('Invalid URL');
    }

    const filename = url.split('/').pop();
    if (!filename) {
      throw new Error('Invalid URL');
    }

    const filePath = join(this.uploadDir, filename);
    await fs.unlink(filePath);
  }
}

export function createImageStorage(): ImageStorage {
  return new LocalImageStorage();
}
