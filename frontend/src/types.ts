export type UploadStatus = 'pending' | 'processing' | 'done' | 'error';

export interface ImageLabel {
  objects: string[];
  scene: string;
}

export interface ImageInfo {
  id: string;
  name: string;
  size: number;
  width: number;
  height: number;
  status: UploadStatus;
  labels?: ImageLabel;
  error?: string;
  path: string;
}

export interface UploadInfo {
  id: string;
  images: ImageInfo[];
  status: UploadStatus;
  createdAt: string;
}