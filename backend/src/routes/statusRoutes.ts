import express from 'express';
import { PrismaClient } from '@prisma/client';
import path from 'path';
import fs from 'fs';

const prisma = new PrismaClient();
const router = express.Router();

router.get('/uploads', async (req, res) => {
  const uploads = await prisma.upload.findMany({
    orderBy: { createdAt: 'desc' },
    include: { images: true }
  });
  res.json(uploads.map(u => ({
    id: u.id,
    status: u.status,
    createdAt: u.createdAt,
    images: u.images.map(img => ({
      id: img.id,
      name: img.name,
      size: img.size,
      width: img.width,
      height: img.height,
      status: img.status,
      labels: img.labels ? JSON.parse(img.labels) : undefined,
      error: img.error,
      path: img.path
    }))
  })));
});

router.get('/upload/:id', async (req, res) => {
  const upload = await prisma.upload.findUnique({
    where: { id: req.params.id },
    include: { images: true }
  });
  if (!upload) return res.status(404).json({ error: 'Not found' });
  res.json({
    id: upload.id,
    status: upload.status,
    createdAt: upload.createdAt,
    images: upload.images.map(img => ({
      id: img.id,
      name: img.name,
      size: img.size,
      width: img.width,
      height: img.height,
      status: img.status,
      labels: img.labels ? JSON.parse(img.labels) : undefined,
      error: img.error,
      path: img.path
    }))
  });
});

router.get('/image/:filename', (req, res) => {
  const filePath = path.join(__dirname, '../../uploads', req.params.filename);
  if (!fs.existsSync(filePath)) return res.status(404).send('Not found');
  res.sendFile(filePath);
});

export default router;