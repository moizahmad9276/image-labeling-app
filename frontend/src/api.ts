import axios from 'axios';
import { UploadInfo } from './types';

const API_URL = 'http://localhost:4000/api';

export const uploadImages = async (files: File[]) => {
  const formData = new FormData();
  files.forEach(f => formData.append('images', f));
  const res = await axios.post(`${API_URL}/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return res.data.uploadId as string;
};

export const fetchUploads = async (): Promise<UploadInfo[]> => {
  const res = await axios.get(`${API_URL}/uploads`);
  return res.data;
};

export const fetchUpload = async (id: string): Promise<UploadInfo> => {
  const res = await axios.get(`${API_URL}/upload/${id}`);
  return res.data;
};

export const getImageUrl = (filename: string) =>
  `http://localhost:4000/uploads/${encodeURIComponent(filename)}`;