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
    // Create upload dir if it doesn't exist
    try {
      await fs.mkdir(this.uploadDir, { recursive: true });
    } catch (err) {
      // dir may already exist
    }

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
    if (!url.startsWith('/uploads/')) {
      throw new Error('Invalid URL');
    }

    const filename = url.split('/').pop();
    if (!filename) {
      throw new Error('Invalid URL');
    }

    const filePath = join(this.uploadDir, filename);
    try {
      await fs.unlink(filePath);
    } catch (err) {
      // File may already be deleted or not exist
      console.warn(`Failed to delete file: ${filePath}`, err);
    }
  }
}

export function createImageStorage(): ImageStorage {
  return new LocalImageStorage();
}
