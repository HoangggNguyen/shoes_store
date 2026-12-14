import { test, describe } from 'node:test';
import { strict as assert } from 'node:assert';
import { detectImageType } from '../src/server/storage/magicBytes.ts';
import { processImage } from '../src/server/storage/processImage.ts';
import sharp from 'sharp';

describe('Magic Byte Detection', () => {
  test('should detect JPEG', () => {
    const jpegBuffer = Buffer.from([0xff, 0xd8, 0xff, 0xe0]);
    const result = detectImageType(jpegBuffer);
    assert.equal(result.valid, true);
    assert.equal(result.ext, 'jpg');
    assert.equal(result.mimeType, 'image/jpeg');
  });

  test('should detect PNG', () => {
    const pngBuffer = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const result = detectImageType(pngBuffer);
    assert.equal(result.valid, true);
    assert.equal(result.ext, 'png');
    assert.equal(result.mimeType, 'image/png');
  });

  test('should detect WebP', () => {
    const webpBuffer = Buffer.from([
      0x52, 0x49, 0x46, 0x46, // RIFF
      0x00, 0x00, 0x00, 0x00, // size (don't care)
      0x57, 0x45, 0x42, 0x50, // WEBP
    ]);
    const result = detectImageType(webpBuffer);
    assert.equal(result.valid, true);
    assert.equal(result.ext, 'webp');
    assert.equal(result.mimeType, 'image/webp');
  });

  test('should reject invalid buffer', () => {
    const invalidBuffer = Buffer.from([0x00, 0x00, 0x00]);
    const result = detectImageType(invalidBuffer);
    assert.equal(result.valid, false);
  });

  test('should reject non-image buffer', () => {
    const textBuffer = Buffer.from('This is not an image');
    const result = detectImageType(textBuffer);
    assert.equal(result.valid, false);
  });

  test('should reject .txt file claiming to be .png', () => {
    const fakeBuffer = Buffer.from('PNG file content', 'utf8');
    const result = detectImageType(fakeBuffer);
    assert.equal(result.valid, false);
  });

  test('rejects a truncated PNG signature', () => {
    assert.equal(detectImageType(Buffer.from([0x89, 0x50, 0x4e, 0x47])).valid, false);
  });

  test('rejects an invalid image with a real PNG signature', async () => {
    await assert.rejects(processImage(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])));
  });

  test('resizes a valid image and converts it to WebP', async () => {
    const input = await sharp({ create: { width: 2000, height: 1000, channels: 3, background: '#ffffff' } }).png().toBuffer();
    const output = await processImage(input);
    const metadata = await sharp(output).metadata();
    assert.equal(metadata.format, 'webp');
    assert.equal(metadata.width, 1600);
    assert.equal(metadata.height, 800);
  });
});

