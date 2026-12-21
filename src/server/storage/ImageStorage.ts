import { promises as fs } from 'fs';
import { join } from 'path';
import { buildUploadUrl, candidateName, parseUploadUrl, sanitizeFileName, UPLOAD_EXTS, type UploadExt } from './uploadPath';

export interface ImageStorage {
  save(buffer: Buffer, ext: string, originalName?: string): Promise<{ url: string; path: string }>;
  remove(url: string): Promise<void>;
}

export const UPLOAD_ROOT = join(process.cwd(), 'public', 'uploads');
const MAX_ATTEMPTS = 100;

export class LocalImageStorage implements ImageStorage {
  private uploadDir: string;

  constructor(uploadDir = UPLOAD_ROOT) {
    this.uploadDir = uploadDir;
  }

  /**
   * Saves to public/uploads/YYYY/MM/DD/HHmmss/<original-name>.<ext>.
   * If the same name already exists in that second, "-1", "-2", ... is appended. Never overwrites.
   */
  async save(buffer: Buffer, ext: string, originalName = 'anh'): Promise<{ url: string; path: string }> {
    if (!(UPLOAD_EXTS as readonly string[]).includes(ext)) throw new Error('Invalid image extension');
    const base = sanitizeFileName(originalName);
    const now = new Date();

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const url = buildUploadUrl(now, candidateName(base, attempt), ext as UploadExt);
      const segments = parseUploadUrl(url)!.segments;
      await fs.mkdir(join(this.uploadDir, ...segments.slice(0, -1)), { recursive: true });
      const filePath = join(this.uploadDir, ...segments);
      try {
        // 'wx' fails if the file exists, so two uploads with the same name never replace each other.
        await fs.writeFile(filePath, buffer, { flag: 'wx' });
        return { url, path: filePath };
      } catch (e) {
        if ((e as NodeJS.ErrnoException).code !== 'EEXIST') throw e;
      }
    }
    throw new Error('Không thể đặt tên file ảnh, vui lòng thử lại');
  }

  /** Removes a file by its public URL (current and older layouts). */
  async remove(url: string): Promise<void> {
    const parsed = parseUploadUrl(url);
    if (!parsed) throw new Error('Invalid URL');
    await fs.unlink(join(this.uploadDir, ...parsed.segments));
  }
}

export function createImageStorage(): ImageStorage {
  return new LocalImageStorage();
}
