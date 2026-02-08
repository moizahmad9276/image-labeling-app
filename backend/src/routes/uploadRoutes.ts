import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { PrismaClient } from '@prisma/client';
import { addToQueue } from '../queue/processingQueue';

const prisma = new PrismaClient();
const router = express.Router();

const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

router.post('/upload', upload.array('images', 10), async (req, res) => {
  const files = req.files as Express.Multer.File[];
  if (!files || files.length === 0) return res.status(400).json({ error: 'No files uploaded' });

  const upload = await prisma.upload.create({ data: { status: 'pending' } });
  await Promise.all(files.map(async (file) => {
    const { size, originalname, filename, path: filePath } = file;
    const image = await prisma.image.create({
      data: {
        uploadId: upload.id,
        path: filename,
        name: originalname,
        size,
        width: 0,
        height: 0,
        status: 'processing'
      }
    });
    addToQueue({ imageId: image.id, filePath });
  }));

  await prisma.upload.update({ where: { id: upload.id }, data: { status: 'processing' } });
  res.json({ uploadId: upload.id });
});

export default router;