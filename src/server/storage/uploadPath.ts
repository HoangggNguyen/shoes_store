// Upload URL rules shared by storage, validation schemas and the /uploads route. Pure module (unit-tested).
//
// Current:  /uploads/YYYY/MM/DD/HHmmss/<original-name>.<ext>   (upload time, Vietnam time)
// Older:    /uploads/YYYY/MM/<uuid>.<ext> and /uploads/<uuid>.<ext> (still served, never written again)

export const UPLOAD_EXTS = ["jpg", "png", "webp"] as const;
export type UploadExt = (typeof UPLOAD_EXTS)[number];

const EXT = "(?:jpg|png|webp)";
const UUID = "[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}";
/** Safe file name: starts with a letter or digit, then letters, digits, "-" or "_". No dots, so no "..". */
const NAME = "[a-z0-9][a-z0-9_-]{0,89}";
const CURRENT = `\\d{4}/(?:0[1-9]|1[0-2])/(?:0[1-9]|[12]\\d|3[01])/(?:[01]\\d|2[0-3])[0-5]\\d[0-5]\\d/${NAME}\\.${EXT}`;
const MONTHLY = `\\d{4}/(?:0[1-9]|1[0-2])/${UUID}\\.${EXT}`;
const LEGACY = `${UUID}\\.${EXT}`;

export const UPLOAD_URL_RE = new RegExp(`^/uploads/(?:${CURRENT}|${MONTHLY}|${LEGACY})$`);

export interface ParsedUpload {
  /** Path segments under the uploads directory, e.g. ["2026","12","21","143005","giay-nike.webp"]. */
  segments: string[];
  ext: UploadExt;
}

export function parseUploadUrl(url: string): ParsedUpload | null {
  if (!UPLOAD_URL_RE.test(url)) return null;
  const segments = url.slice("/uploads/".length).split("/");
  const last = segments[segments.length - 1];
  return { segments, ext: last.slice(last.lastIndexOf(".") + 1) as UploadExt };
}

const MAX_BASE = 80; // leaves room for a "-NN" suffix inside the 90-character limit

/**
 * Keeps the original name, made safe for URLs and every file system:
 * Vietnamese accents removed, lower case, spaces and symbols become "-".
 * "Giày Nike Đỏ (2).JPG" -> "giay-nike-do-2". The extension is dropped (the image is re-encoded).
 */
export function sanitizeFileName(original: string): string {
  const dot = original.lastIndexOf(".");
  const base = (dot > 0 ? original.slice(0, dot) : original)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^[-_]+|[-_]+$/g, "")
    .slice(0, MAX_BASE)
    .replace(/[-_]+$/g, "");
  return base || "anh";
}

/** Folder for a new upload, Vietnam calendar and clock (UTC+7), same as order codes. */
export function uploadFolder(date: Date): { year: string; month: string; day: string; time: string } {
  const vn = new Date(date.getTime() + 7 * 3600 * 1000);
  const p = (n: number) => String(n).padStart(2, "0");
  return {
    year: String(vn.getUTCFullYear()),
    month: p(vn.getUTCMonth() + 1),
    day: p(vn.getUTCDate()),
    time: `${p(vn.getUTCHours())}${p(vn.getUTCMinutes())}${p(vn.getUTCSeconds())}`,
  };
}

export function buildUploadUrl(date: Date, name: string, ext: UploadExt): string {
  const { year, month, day, time } = uploadFolder(date);
  return `/uploads/${year}/${month}/${day}/${time}/${name}.${ext}`;
}

/** Name to try on the n-th attempt when a file with the same name already exists in the same second. */
export const candidateName = (base: string, attempt: number) => (attempt === 0 ? base : `${base}-${attempt}`);
