export type UploadStatus = 'pending' | 'processing' | 'done' | 'error';

export interface ImageMetadata {
  name: string;
  size: number;
  width: number;
  height: number;
}

export interface ImageLabel {
  objects: string[];
  scene: string;
}

export interface ImageInfo {
  id: string;
  metadata: ImageMetadata;
  labels?: ImageLabel;
  status: UploadStatus;
  error?: string;
  path: string;
}

export interface UploadInfo {
  id: string;
  images: ImageInfo[];
  status: UploadStatus;
  createdAt: string;
}