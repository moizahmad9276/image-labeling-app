import { PrismaClient } from '@prisma/client';
import { getImageMetadata } from '../services/imageService';
import { getLabels } from '../services/labelingService';

const prisma = new PrismaClient();

type QueueItem = { imageId: string; filePath: string };
const processingQueue: QueueItem[] = [];
let processing = false;

export function addToQueue(item: QueueItem) {
  processingQueue.push(item);
  processQueue();
}

async function processQueue() {
  if (processing) return;
  processing = true;
  while (processingQueue.length > 0) {
    const { imageId, filePath } = processingQueue.shift()!;
    await processImage(imageId, filePath);
  }
  processing = false;
}

async function processImage(imageId: string, filePath: string) {
  try {
    const { width, height } = await getImageMetadata(filePath);
    const labels = await getLabels(filePath);

    await prisma.image.update({
      where: { id: imageId },
      data: {
        width,
        height,
        labels: JSON.stringify(labels),
        status: 'done'
      }
    });
  } catch (err: any) {
    await prisma.image.update({
      where: { id: imageId },
      data: { status: 'error', error: err.message }
    });
  }
}