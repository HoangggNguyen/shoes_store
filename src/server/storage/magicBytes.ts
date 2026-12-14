export interface MagicByteResult {
  valid: boolean;
  ext: string;
  mimeType: string;
}

export function detectImageType(buffer: Buffer): MagicByteResult {
  if (buffer.length < 4) {
    return { valid: false, ext: '', mimeType: '' };
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { valid: true, ext: 'jpg', mimeType: 'image/jpeg' };
  }

  // PNG's full eight-byte signature
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return { valid: true, ext: 'png', mimeType: 'image/png' };
  }

  // WebP: RIFF ... WEBP
  if (
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer.length >= 12 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return { valid: true, ext: 'webp', mimeType: 'image/webp' };
  }

  return { valid: false, ext: '', mimeType: '' };
}
