import express from 'express';
import cors from 'cors';
import uploadRoutes from './routes/uploadRoutes';
import statusRoutes from './routes/statusRoutes';
import { PrismaClient } from '@prisma/client';
import path from 'path';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/api', uploadRoutes);
app.use('/api', statusRoutes);

const prisma = new PrismaClient();

// Periodically update upload status
setInterval(async () => {
  const uploads = await prisma.upload.findMany({ include: { images: true } });
  for (const upload of uploads) {
    if (upload.status === 'done' || upload.status === 'error') continue;
    const statuses = upload.images.map(i => i.status);
    if (statuses.every(s => s === 'done')) {
      await prisma.upload.update({ where: { id: upload.id }, data: { status: 'done' } });
    } else if (statuses.some(s => s === 'error')) {
      await prisma.upload.update({ where: { id: upload.id }, data: { status: 'error' } });
    }
  }
}, 2000);

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});