import sharp from "sharp";

export async function processImage(buffer: Buffer): Promise<Buffer> {
  // 210 MP covers 200 MP phone cameras (16320 x 12240 = 199.7 MP) in case a photo is not shrunk in the browser.
  return sharp(buffer, { limitInputPixels: 210_000_000, failOn: "error" })
    .rotate()
    .resize(1600, 1600, { fit: "inside", withoutEnlargement: true })
    .webp()
    .toBuffer();
}
