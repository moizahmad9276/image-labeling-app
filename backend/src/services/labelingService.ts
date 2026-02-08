import axios from 'axios';
import fs from 'fs';

const HF_API_KEY = process.env.HF_API_KEY || '';

export async function getLabels(filePath: string): Promise<{ objects: string[]; scene: string }> {
  const fileData = fs.readFileSync(filePath);

  // Object detection
  const objectsRes = await axios.post(
    'https://api-inference.huggingface.co/models/facebook/detr-resnet-50',
    fileData,
    { headers: { Authorization: `Bearer ${HF_API_KEY}`, 'Content-Type': 'image/jpeg' } }
  );
  const objects = (objectsRes.data || [])
    .filter((o: any) => o.score > 0.7)
    .map((o: any) => o.label);

  // Scene classification
  const sceneRes = await axios.post(
    'https://api-inference.huggingface.co/models/yuval-alaluf/clip_scene_classification',
    fileData,
    { headers: { Authorization: `Bearer ${HF_API_KEY}`, 'Content-Type': 'image/jpeg' } }
  );
  const scene = sceneRes.data?.[0]?.label || 'unknown';

  return { objects, scene };
}