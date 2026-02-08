import sharp from 'sharp';

export async function getImageMetadata(filePath: string) {
  const image = sharp(filePath);
  const { width, height } = await image.metadata();
  return { width: width || 0, height: height || 0 };
}